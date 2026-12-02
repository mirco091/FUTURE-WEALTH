import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink:"#080A12", violet:"#9B7BFF", cyan:"#63D7F5", gold:"#F2D18B" },
    boxShadow: { glow:"0 0 80px rgba(155,123,255,.22)" }
  }},
  plugins: []
};
export default config;