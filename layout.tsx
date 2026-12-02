import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "FUTURE WEALTH | 未来の自分を、今診断する。",
  description: "たった5つの質問から、65歳のあなたの未来資産と資産タイプを診断。未来の自分を発見するエンタメ体験。",
  applicationName: "FUTURE WEALTH",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: { title:"FUTURE WEALTH", description:"未来の自分を、今診断する。", type:"website", images:["/og-default.svg"] },
  twitter: { card:"summary_large_image", title:"FUTURE WEALTH", description:"あなたの65歳、いくらになっている？" },
  robots: { index:true, follow:true }
};
export const viewport: Viewport = { themeColor:"#080a12", width:"device-width", initialScale:1, maximumScale:1 };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ja"><body>{children}</body></html>;
}