'use client';
import { useRef,useState } from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import { ArrowUpRight,Download,Share2,RotateCcw,ShieldCheck,Sparkles } from "lucide-react";
import { Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis } from "recharts";
import { assetsFor,calculate,futureValue,yen,type Answers } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";
import AdSlot from "@/components/ad-slot";
import PartnerCard from "@/components/partner-card";
import PremiumCard from "@/components/premium-card";
export default function Report({answers,onReset}:{answers:Answers;onReset:()=>void}) {
 const report=calculate(answers),shareRef=useRef<HTMLDivElement>(null),[saving,setSaving]=useState(false);
 const assets=assetsFor(report.future);
 const chart=Array.from({length:report.years+1},(_,i)=>({age:answers.age+i,base:Math.round(futureValue(answers.savings,report.monthlySurplus,i)+futureValue(0,report.nisaMonthly,i)),improved:Math.round(futureValue(answers.savings,report.monthlySurplus+10000,i)+futureValue(0,report.nisaMonthly,i))})).filter((_,i)=>i%Math.max(1,Math.ceil(report.years/12))===0);
 const share=()=>{trackEvent("share_x",{rank:report.rank});const text=`私の未来タイプは ${report.animal} ${report.title}（${report.rank}）！65歳の予想資産は ${yen(report.future)}。あなたの未来も診断してみて。`;const shareUrl=`${window.location.origin}/?ref=xshare&utm_source=x&utm_medium=social`;window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,"_blank","noopener,noreferrer")};
 const save=async()=>{if(!shareRef.current)return;setSaving(true);try{const data=await toPng(shareRef.current,{pixelRatio:2,cacheBust:true});trackEvent("share_image",{rank:report.rank});const a=document.createElement("a");a.download="future-wealth-report.png";a.href=data;a.click()}catch{alert("画像の保存に失敗しました。もう一度お試しください。")}finally{setSaving(false)}};
 const cards=[{label:"毎月＋1万円を追加で積立",value:yen(report.improved),delta:report.improved-report.future},{label:"NISAを継続した場合",value:yen(report.nisaFuture),delta:report.nisaFuture-report.baseFuture}];
 return <main className="container pb-24 pt-8">
  <div className="flex justify-between items-center mb-8"><span className="eyebrow">YOUR FUTURE REPORT</span><button className="ghost-btn text-xs" onClick={onReset}><RotateCcw size={14}/>再診断</button></div>
  <motion.section initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} className="glass rounded-[32px] p-6 sm:p-10 text-center relative overflow-hidden">
   <div className="orb w-48 h-48 bg-violet-500/20 top-0 left-1/2 -translate-x-1/2" style={{filter:"blur(55px)"}}/>
   <p className="eyebrow relative">YOUR FUTURE AVATAR</p>
   <div className="text-7xl sm:text-8xl my-5 relative drop-shadow-[0_0_35px_rgba(165,138,255,.4)]">{report.animal}</div>
   <div className="text-sm tracking-[.3em] text-violet-200 font-bold">{report.rank} CLASS</div>
   <h1 className="text-3xl sm:text-5xl font-black mt-3 gradient-text">{report.title}</h1>
   <p className="muted mt-4 max-w-lg mx-auto">{report.description}</p>
   <div className="mt-9 pt-7 border-t border-white/10">
    <p className="eyebrow">YOUR ESTIMATED WEALTH AT 65</p>
    <div className="text-5xl sm:text-7xl font-extrabold tracking-tight mt-3">{yen(report.future)}</div>
    <p className="muted text-xs mt-3">現在のNISA積立を継続・年率3%想定</p>
   </div>
  </motion.section>
  <div className="grid sm:grid-cols-3 gap-3 mt-4">
   <Metric label="資産レベルスコア" value={`${report.score}/100`} note="独自の参考スコア"/>
   <Metric label="FIRE進捗率" value={`${Math.round(report.fireProgress)}%`} note="年間支出×25年を目安"/>
   <Metric label="老後安心スコア" value={`${report.security}/100`} note="貯蓄・収支・積立から算出"/>
  </div>
  <section className="mt-14">
   <SectionTitle kicker="WEALTH JOURNEY" title="未来の資産は、こう育つ。"/>
   <div className="glass rounded-3xl p-4 sm:p-6">
    <div className="h-64 sm:h-80">
     <ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}><defs><linearGradient id="wealthFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a58aff" stopOpacity={.38}/><stop offset="100%" stopColor="#a58aff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#ffffff12" vertical={false}/><XAxis dataKey="age" stroke="#777b91" tickLine={false} axisLine={false} tickFormatter={v=>`${v}歳`}/><YAxis stroke="#777b91" tickLine={false} axisLine={false} tickFormatter={v=>`${Math.round(v/100000000*10)/10}億`}/><Tooltip contentStyle={{background:"#15172a",border:"1px solid #ffffff20",borderRadius:12}} formatter={(v:number)=>yen(v)}/><Area type="monotone" dataKey="base" name="予想資産" stroke="#b8a5ff" strokeWidth={3} fill="url(#wealthFill)"/></AreaChart></ResponsiveContainer>
    </div>
    <p className="muted text-xs mt-2">※グラフは年次の概算です。将来の運用成果を保証するものではありません。</p>
   </div>
  </section>
  <section className="mt-14">
   <SectionTitle kicker="WHAT IF" title="少し変えるだけで、未来は変わる。"/>
   <div className="grid sm:grid-cols-2 gap-3">{cards.map(c=><div key={c.label} className="glass rounded-3xl p-6"><p className="muted text-sm">{c.label}</p><p className="text-3xl font-bold mt-3">{c.value}</p><p className="text-emerald-300 text-sm mt-2">＋{yen(c.delta)} 増える可能性</p></div>)}</div>
  </section>
  <section className="mt-14">
   <SectionTitle kicker="WEALTH IN REAL LIFE" title="この資産、何に変えられる？"/>
   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{assets.map(x=><div key={x.name} className="glass rounded-2xl p-4"><div className="text-3xl">{x.emoji}</div><p className="font-bold mt-3 text-sm">{x.name}</p><p className="text-xl font-extrabold mt-2">{x.count.toLocaleString()}<span className="text-xs muted ml-1">{x.unit}</span></p><p className="muted text-[10px] mt-2">参考価格で単純換算</p></div>)}</div>
  </section>
  <AdSlot placement="report"/>
  <section className="mt-10 grid gap-3">
   <PartnerCard/>
   <PremiumCard/>
  </section>
  <section className="mt-14">
   <SectionTitle kicker="YOUR NEXT MOVE" title="未来へのヒント"/>
   <div className="glass rounded-3xl p-6 flex gap-4"><div className="text-violet-300"><Sparkles size={24}/></div><div><p className="font-bold">毎月の黒字を、未来の味方に。</p><p className="muted text-sm mt-2 leading-7">毎月の収支を把握し、無理のない範囲で積立を続けることが将来資産の土台になります。まずは生活費を圧迫しない範囲で、積立額を見直してみましょう。</p></div></div>
  </section>
  <section className="mt-14">
   <div ref={shareRef} className="rounded-[28px] p-7 sm:p-10 text-center overflow-hidden" style={{background:"radial-gradient(circle at 50% 0%,#453078,#17152c 55%,#0b1020)"}}>
    <p className="text-xs tracking-[.25em] text-violet-200 font-bold">FUTURE WEALTH / MY REPORT</p>
    <div className="text-6xl my-5">{report.animal}</div><p className="text-sm text-violet-200">{report.rank} CLASS</p><h2 className="text-3xl font-black mt-2">{report.title}</h2><p className="text-xs text-white/60 mt-6">65歳の予想資産</p><p className="text-4xl font-extrabold mt-2">{yen(report.future)}</p><div className="h-px bg-white/20 my-6"/><p className="text-xs text-white/70">あなたの未来は、今から変えられる。</p><p className="text-[10px] text-white/40 mt-4">FUTURE WEALTH</p>
   </div>
   <div className="grid sm:grid-cols-2 gap-3 mt-4"><button className="primary-btn" onClick={share}><Share2 size={17}/>Xでシェア<ArrowUpRight size={16}/></button><button className="ghost-btn" onClick={save} disabled={saving}><Download size={17}/>{saving?"画像を作成中…":"画像を保存"}</button></div>
  </section>
  <div className="flex gap-2 items-start mt-10 text-xs muted leading-6"><ShieldCheck size={16} className="shrink-0 mt-1"/>この診断はエンタメ目的の概算です。年率3%の一定利回りを仮定し、毎月の支出にはNISA積立額を含めず、収支から無理なく拠出できるNISA額と、それ以外の黒字を年率3%で運用する仮定です。入力されたNISA額が収支を超える場合は、拠出可能額までに調整します。税金・インフレ・年金・退職金などは考慮していません。全国順位は比較可能な統計データを接続するまで表示しません。投資判断には利用しないでください。</div>
 </main>;
}
function Metric({label,value,note}:{label:string;value:string;note:string}){return <div className="glass rounded-2xl p-5"><p className="muted text-xs">{label}</p><p className="text-3xl font-extrabold mt-2">{value}</p><p className="muted text-[10px] mt-2">{note}</p></div>}
function SectionTitle({kicker,title}:{kicker:string;title:string}){return <div className="mb-5"><p className="eyebrow">{kicker}</p><h2 className="text-2xl sm:text-3xl font-extrabold mt-2">{title}</h2></div>}
