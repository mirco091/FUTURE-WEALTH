export type Answers = { age:number; income:number; expense:number; savings:number; nisa:number };
export type Report = {
  years:number; future:number; baseFuture:number; improved:number; nisaFuture:number;
  monthlySurplus:number; nisaMonthly:number; savingsRate:number; fireProgress:number; security:number;
  rank:string; animal:string; title:string; description:string; score:number;
};
const RATE = 0.03;
export function futureValue(principal:number, monthly:number, years:number, annualRate=RATE) {
  const months=Math.max(0,Math.round(years*12)), r=Math.pow(1+annualRate,1/12)-1;
  if(months===0) return principal;
  const growth=Math.pow(1+r,months);
  return principal*growth + (r===0 ? monthly*months : monthly*(growth-1)/r);
}
export function yen(n:number) {
  if(!Number.isFinite(n)) return "—";
  if(n>=100_000_000) return `${(n/100_000_000).toFixed(2).replace(/\.?0+$/,"")}億円`;
  if(n>=10_000) return `${(n/10_000).toFixed(0)}万円`;
  return `${Math.round(n).toLocaleString("ja-JP")}円`;
}
export function calculate(a:Answers):Report {
 const years=Math.max(0,65-a.age);
 const availableAfterExpenses=Math.max(0,a.income/12-a.expense);
 const nisaMonthly=Math.min(a.nisa,availableAfterExpenses);
 const monthlySurplus=Math.max(0,availableAfterExpenses-nisaMonthly);
 const savingsRate=Math.max(0,Math.min(1,(monthlySurplus+nisaMonthly)/(a.income/12||1)));
 const invest=monthlySurplus;
 // Monthly expenses exclude NISA. The remaining surplus is assumed invested at 3%; NISA is modeled separately at 3%.
 const baseFuture=futureValue(a.savings,invest,years);
 const nisaFuture=baseFuture+futureValue(0,nisaMonthly,years);
 const improved=nisaFuture+futureValue(0,10_000,years);
 const future=nisaFuture;
 const annualExpense=a.expense*12;
 const fireTarget=annualExpense*25;
 const fireProgress=fireTarget>0?Math.min(100,(future/fireTarget)*100):100;
 const security=Math.min(100,Math.round((Math.min(1,a.savings/(annualExpense*6||1))*35)+(savingsRate*40)+(Math.min(1,years>0?nisaMonthly*12/(a.income||1):0)*25)));
 const score=Math.max(0,Math.min(100,Math.round(Math.min(45,future/100_000_000*45)+savingsRate*35+Math.min(1,a.savings/(annualExpense*12||1))*20)));
 const tiers=[
  {min:85,rank:"SSS",animal:"🐉",title:"ドラゴン投資家",description:"長期視点と資産形成の土台を持つ、未来を切り拓くタイプ。"},
  {min:75,rank:"SS",animal:"🦅",title:"イーグル資産家",description:"高い視座で未来を見渡す、成長ポテンシャルの高いタイプ。"},
  {min:65,rank:"S",animal:"🦁",title:"ライオン富豪",description:"資産形成を力強く進める、安定感のあるリーダータイプ。"},
  {min:52,rank:"A",animal:"🐆",title:"チーター堅実派",description:"着実な積み上げが未来の選択肢を広げるタイプ。"},
  {min:38,rank:"B",animal:"🐺",title:"オオカミ標準派",description:"自分のペースで資産形成を育てていけるタイプ。"},
  {min:22,rank:"C",animal:"🦝",title:"タヌキ節約家",description:"小さな改善を積み重ねることで伸びしろが広がるタイプ。"},
  {min:0,rank:"D",animal:"🐣",title:"ヒヨコ初心者",description:"ここから未来を変えていける、可能性のスタート地点。"}
 ];
 const tier=tiers.find(t=>score>=t.min)!;
 return {years,future,baseFuture,improved,nisaFuture,monthlySurplus,nisaMonthly,savingsRate,fireProgress,security,score,...tier};
}
export function assetsFor(future:number) {
 return [
  {name:"ロレックス",emoji:"⌚",price:1_500_000,unit:"本"},
  {name:"リザードン PSA10",emoji:"🔥",price:2_500_000,unit:"枚"},
  {name:"ポルシェ911",emoji:"🏎️",price:20_000_000,unit:"台"},
  {name:"ハワイ旅行",emoji:"🌴",price:800_000,unit:"回"}
 ].map(x=>({...x,count:Math.floor(future/x.price)}));
}