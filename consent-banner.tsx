'use client';
import { useEffect, useState } from "react";
import { grantAnalyticsConsent, denyAnalyticsConsent } from "@/lib/analytics";
export default function ConsentBanner(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{setVisible(!localStorage.getItem("fw-analytics-consent"));},[]);
 if(!visible)return null;
 return <div className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-3xl glass rounded-2xl p-4 shadow-2xl">
  <p className="font-bold text-sm">利用状況の分析について</p>
  <p className="muted text-xs leading-5 mt-1">サービス改善のため、同意いただいた場合のみ匿名の利用イベントを計測します。診断に入力した年収・貯金額などは分析ツールへ送信しません。</p>
  <div className="flex gap-2 mt-3"><button className="primary-btn !py-2 !px-4 !text-xs" onClick={()=>{grantAnalyticsConsent();setVisible(false)}}>同意する</button><button className="ghost-btn !py-2 !px-4 !text-xs" onClick={()=>{denyAnalyticsConsent();setVisible(false)}}>同意しない</button></div>
 </div>;
}
