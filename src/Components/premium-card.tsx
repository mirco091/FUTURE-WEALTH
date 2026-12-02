'use client';
import { Crown,ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
export default function PremiumCard(){
 const url=process.env.NEXT_PUBLIC_PREMIUM_URL;
 if(!url)return null;
 return <a href={url} target="_blank" rel="noopener noreferrer" onClick={()=>trackEvent("premium_click")} className="block rounded-3xl p-6 border border-amber-200/20" style={{background:"linear-gradient(135deg,#342b22,#171522 75%)"}}>
  <div className="flex items-center justify-between"><div><p className="text-amber-200 text-[10px] font-bold tracking-[.2em]">FUTURE WEALTH PLUS</p><h3 className="text-lg font-bold mt-2">もっと詳しい未来を知る</h3><p className="text-white/60 text-xs mt-2">複数の利回り・積立シナリオを比較する詳細レポート。</p></div><Crown className="text-amber-200" size={28}/></div>
  <div className="text-amber-100 text-sm font-bold mt-5">詳細レポートを見る <ArrowUpRight className="inline" size={15}/></div>
 </a>;
}
