import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import IntroLoader from "@/components/IntroLoader";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Grace Community Church", template: "%s · Grace Community Church" },
  description: "A welcoming Christian church family. Come as you are. Leave transformed.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1e1b4b" };

const themeScript = `try{var t=localStorage.getItem('grace_theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Providers>
          <IntroLoader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
