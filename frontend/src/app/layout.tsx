import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { IBM_Plex_Mono } from "next/font/google";
import { DevTools } from "@/components/DevTools";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Supporting Your Growth — 精密な競合分析で市場シェアを伸ばす",
  description:
    "URLを入力するだけで、競合との差分を5軸で自動分析。データに基づいた成長戦略を立案できます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark">
      <body
        className={`${geistSans.variable} ${ibmPlexMono.variable} antialiased bg-black`}
      >
        {children}
        <DevTools />
      </body>
    </html>
  );
}
