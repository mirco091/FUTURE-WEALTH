'use client';
import { useEffect } from "react";
import Script from "next/script";
export default function AdSlot({placement}:{placement:"report"|"guide"}){
 const client=process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
 const slot=placement==="report"?process.env.NEXT_PUBLIC_ADSENSE_REPORT_SLOT:process.env.NEXT_PUBLIC_ADSENSE_GUIDE_SLOT;
 useEffect(()=>{
  if(!client||!slot)return;
  try{(window as Window & {adsbygoogle?:unknown[]}).adsbygoogle=(window as Window & {adsbygoogle?:unknown[]}).adsbygoogle||[];
   ((window as Window & {adsbygoogle:unknown[]}).adsbygoogle).push({});
  }catch{}
 },[client,slot]);
 if(!client||!slot)return null;
 return <div className="my-8 rounded-2xl border border-white/10 p-3">
  <p className="muted text-[10px] mb-2">広告</p>
  <Script id="adsbygoogle-loader" strategy="afterInteractive" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`} crossOrigin="anonymous"/>
  <ins className="adsbygoogle" style={{display:"block"}} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true"/>
 </div>;
}
