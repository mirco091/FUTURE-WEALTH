import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
 return { name:"FUTURE WEALTH", short_name:"FUTURE WEALTH", description:"未来の自分を、今診断する。", start_url:"/", display:"standalone", background_color:"#080a12", theme_color:"#080a12", icons:[] };
}