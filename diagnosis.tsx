'use client';
import { useState } from "react";
import { AnimatePresence,motion } from "framer-motion";
import { ArrowLeft,ArrowRight,Sparkles } from "lucide-react";
import type { Answers } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";
const questions=[
 {key:"age",label:"まず、今のあなたは何歳？",sub:"現在の年齢を教えてください。",unit:"歳",min:18,max:64,step:1,placeholder:"28"},
 {key:"income",label:"年間の収入はどのくらい？",sub:"税引前の年収でOK。ざっくりで大丈夫です。",unit:"万円 / 年",min:100,max:3000,step:50,placeholder:"650"},
 {key:"expense",label:"毎月、いくら使っている？",sub:"家賃・食費・趣味など。NISA積立額は含めずに入力してください。",unit:"万円 / 月",min:3,max:150,step:1,placeholder:"25"},
 {key:"savings",label:"今の貯金・投資資産は？",sub:"預金や投資信託など、現在の金融資産の合計。",unit:"万円",min:0,max:10000,step:10,placeholder:"200"},
 {key:"nisa",label:"NISAは毎月いくら積み立ててる？",sub:"つみたて投資枠・成長投資枠の合計でOK。",unit:"万円 / 月",min:0,max:30,step:0.5,placeholder:"3"}
] as const;
export default function Diagnosis({onComplete}:{onComplete:(a:Answers)=>void}) {
 const [step,setStep]=useState(0);
 const [values,setValues]=useState<Record<string,string>>({age:"28",income:"650",expense:"25",savings:"200",nisa:"3"});
 const q=questions[step];
 const value=values[q.key]??"";
 const valid=value!==""&&Number(value)>=q.min&&Number(value)<=q.max;
 const update=(v:string)=>setValues(p=>({...p,[q.key]:v}));
 const next=()=>{if(!valid)return;if(step===questions.length-1){const completed={age:Number(values.age),income:Number(values.income)*10000,expense:Number(values.expense)*10000,savings:Number(values.savings)*10000,nisa:Number(values.nisa)*10000};trackEvent("diagnosis_complete");onComplete(completed);}else setStep(s=>s+1)};
 return <div className="container" style={{maxWidth:700,paddingTop:36,paddingBottom:80}}>
  <div className="flex items-center justify-between mb-5"><span className="eyebrow">YOUR FUTURE / INPUT</span><span className="text-xs muted">{step+1} / 5</span></div>
  <div className="progress mb-12"><span style={{width:`${(step+1)*20}%`}}/></div>
  <AnimatePresence mode="wait">
   <motion.div key={step} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.25}}>
    <div className="mb-3 text-violet-300"><Sparkles size={22}/></div>
    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">{q.label}</h1>
    <p className="muted mt-3 mb-10">{q.sub}</p>
    <div className="glass rounded-3xl p-5 sm:p-8">
     <div className="flex items-end gap-3">
      <input className="field" type="number" inputMode="decimal" min={q.min} max={q.max} step={q.step} value={value} placeholder={q.placeholder} onChange={e=>update(e.target.value)} onKeyDown={e=>e.key==="Enter"&&next()} autoFocus/>
      <span className="muted text-sm whitespace-nowrap pb-4">{q.unit}</span>
     </div>
     <input aria-label={q.label} className="w-full mt-8 accent-violet-400" type="range" min={q.min} max={q.max} step={q.step} value={value||q.min} onChange={e=>update(e.target.value)}/>
     <div className="flex justify-between text-xs muted mt-2"><span>{q.min.toLocaleString()}{q.unit.split(" ")[0]}</span><span>{q.max.toLocaleString()}{q.unit.split(" ")[0]}</span></div>
    </div>
   </motion.div>
  </AnimatePresence>
  <div className="flex gap-3 mt-8">
   {step>0&&<button className="ghost-btn" onClick={()=>setStep(s=>s-1)}><ArrowLeft size={17}/>戻る</button>}
   <button className="primary-btn flex-1" disabled={!valid} onClick={next}>{step===4?"未来を診断する":"次へ進む"}<ArrowRight size={17}/></button>
  </div>
  <p className="text-center muted text-xs mt-6">入力内容はこのブラウザ内で計算されます。アカウント登録は不要です。</p>
 </div>;
}