'use client';
import { useEffect,useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight,Orbit,Sparkles,ShieldCheck,Zap,Users,TrendingUp,Gift } from "lucide-react";
import Diagnosis from "@/Components/diagnosis";
import Report from "@/Components/report";
import ConsentBanner from "@/Components/consent-banner";
import AnalyticsLoader from "@/Components/analytics-loader";
import type { Answers } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";
export default function Home() {
 const [mode,setMode]=useState<"home"|"quiz"|"report">("home");
 const [answers,setAnswers]=useState<Answers|null>(null);
 useEffect(()=>{const raw=new URLSearchParams(window.location.search).get("ref")||"direct";const ref=["xshare","friend","campaign"].includes(raw)?raw:"direct";trackEvent("landing_view",{ref});},[]);
 const start=()=>{trackEvent("diagnosis_start");setMode("quiz");window.scrollTo({top:0,behavior:"smooth"})};
 const finish=(a:Answers)=>{setAnswers(a);setMode("report");trackEvent("report_view");window.scrollTo({top:0,behavior:"smooth"})};
 const reset=()=>{setAnswers(null);setMode("home");window.scrollTo({top:0,behavior:"smooth"})};
 return <div className="app-bg min-h-screen">
  <header className="container h-20 flex items-center justify-between relative z-10"><a href="/" className="flex items-center gap-2"><div className="w-9 h-9 rounded-xl bg-violet-400/15 border border-violet-200/20 flex items-center justify-center"><Orbit size={19} className="text-violet-200"/></div><span className="font-extrabold tracking-[.12em] text-sm">FUTURE WEALTH</span></a><span className="text-[10px] tracking-[.18em] muted hidden sm:block">A GLIMPSE OF YOUR FUTURE</span></header>
  {mode==="home"&&<main>
   <section className="container min-h-[660px] flex flex-col justify-center items-center text-center relative py-16">
    <div className="orb w-64 h-64 bg-violet-500/20 top-28 left-[8%]" style={{filter:"blur(65px)"}}/><div className="orb w-56 h-56 bg-cyan-400/15 bottom-16 right-[8%]" style={{filter:"blur(65px)",animationDelay:"-3s"}}/>
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="relative max-w-4xl">
     <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-2 text-xs muted mb-8"><Sparkles size={14} className="text-violet-300"/> たった5つの質問・約2分・完全無料</div>
     <h1 className="hero-title text-6xl sm:text-8xl font-black tracking-[-.06em] leading-[1.06]">あなたの未来は、<br/><span className="gradient-text">いくらの価値</span>になる？</h1>
     <p className="muted text-sm sm:text-lg mt-8 leading-8">年齢・年収・支出・貯金・NISA。<br className="hidden sm:block"/>5つの答えから、65歳のあなたと未来の資産タイプを診断。</p>
     <button className="primary-btn mt-10 text-base" onClick={start}>無料で未来を診断する <ArrowRight size={18}/></button>
     <p className="muted text-[10px] mt-5">登録不要 · 約2分 · 入力した金額は分析ツールに送信しません</p>
     <div className="flex justify-center gap-5 mt-10 text-[11px] muted"><span className="inline-flex items-center gap-1"><ShieldCheck size={13}/>登録不要</span><span className="inline-flex items-center gap-1"><Zap size={13}/>約2分</span><span className="inline-flex items-center gap-1"><Gift size={13}/>無料</span></div>
    </motion.div>
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[.25em] muted">SCROLL TO EXPLORE ↓</div>
   </section>
   <section className="container pb-20">
    <div className="grid sm:grid-cols-3 gap-3">
     {[{icon:<Orbit/>,t:"未来の自分がわかる",d:"65歳の予想資産と、あなたの資産キャラクターをチェック。"},{icon:<TrendingUp/>,t:"選択で未来が変わる",d:"毎月1万円の追加積立やNISA継続で未来を比較。"},{icon:<Users/>,t:"友達と結果をシェア",d:"診断カードをSNSに投稿して、友達の結果も見てみよう。"}].map((x,i)=><motion.div whileHover={{y:-5}} key={i} className="glass rounded-3xl p-6"><div className="text-violet-200 mb-5">{x.icon}</div><h3 className="font-bold">{x.t}</h3><p className="muted text-sm leading-6 mt-3">{x.d}</p></motion.div>)}
    </div>
    <div className="glass rounded-3xl p-7 sm:p-10 mt-4 flex flex-col sm:flex-row items-center justify-between gap-5"><div><p className="eyebrow">SHARE YOUR FUTURE</p><h2 className="text-2xl font-extrabold mt-2">あなたの結果、友達はどうなる？</h2><p className="muted text-sm mt-2">まずは自分の未来タイプを診断してみよう。</p></div><button className="primary-btn" onClick={start}>診断をはじめる <ArrowRight size={16}/></button></div>
    <div className="text-center mt-24"><p className="eyebrow">NOT A MONEY APP. A FUTURE EXPERIENCE.</p><h2 className="text-3xl sm:text-5xl font-extrabold mt-4 leading-tight">未来は、予測するだけじゃない。<br/><span className="gradient-text">楽しむものだ。</span></h2></div>
   </section>
  </main>}
  {mode==="quiz"&&<Diagnosis onComplete={finish}/>}
  {mode==="report"&&answers&&<Report answers={answers} onReset={reset}/>}
  <footer className="container border-t border-white/10 py-8 flex flex-col sm:flex-row gap-3 justify-between text-[10px] muted"><span>© 2026 FUTURE WEALTH</span><span><a href="/guide" className="hover:text-white">診断の仕組み</a> · <a href="/privacy" className="hover:text-white">プライバシー</a> · エンタメ目的の概算診断です。</span></footer>
  <ConsentBanner/>
  <AnalyticsLoader/>
 </div>;
}
