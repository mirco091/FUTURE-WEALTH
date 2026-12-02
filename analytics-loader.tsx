'use client';
import { useEffect,useState } from "react";
import Script from "next/script";
export default function AnalyticsLoader(){
 const [enabled,setEnabled]=useState(false);
 const id=process.env.NEXT_PUBLIC_GA_ID;
 useEffect(()=>{
  const sync=()=>setEnabled(localStorage.getItem("fw-analytics-consent")==="granted");
  sync();window.addEventListener("fw-consent-changed",sync);
  return ()=>window.removeEventListener("fw-consent-changed",sync);
 },[]);
 if(!id||!enabled)return null;
 return <><Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive"/><Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{send_page_view:false});`}</Script></>;
}
