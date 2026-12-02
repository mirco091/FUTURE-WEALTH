'use client';
import { trackEvent } from "@/lib/analytics";
import { ArrowUpRight,Compass } from "lucide-react";
export default function PartnerCard(){
 const url=process.env.NEXT_PUBLIC_PARTNER_URL;
 const label=process.env.NEXT_PUBLIC_PARTNER_LABEL||"資産形成サービスをチェック";
 if(!url)return null;
 return <a href={url} target="_blank" rel="sponsored noopener noreferrer" onClick={()=>trackEvent("affiliate_click")} className="glass rounded-3xl p-6 block hover:border-violet-300/40 transition-colors">
  <div className="flex items-center justify-between gap-4"><div><p className="eyebrow">PARTNER CONTENT</p><h3 className="font-bold mt-2">次の一歩を見つける</h3><p className="muted text-xs mt-2">資産形成に役立つ外部サービスの情報はこちら。</p></div><div className="text-violet-200"><Compass size={26}/></div></div>
  <div className="mt-4 text-sm font-bold text-violet-200">{label} <ArrowUpRight className="inline" size={15}/></div>
  <p className="muted text-[10px] mt-3">広告・アフィリエイトリンクを含む場合があります。</p>
 </a>;
}
