import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Suspense } from "react";
import { Providers } from "@/components/Providers";
import SmoothScroll from "@/components/SmoothScroll";
import { Cursor, RippleListener } from "@/components/fx";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: "TOGOLOVE – VIP Matchmaking",
  description: "One Nation. One Connection. A Lifetime of Love.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <Providers>{children}</Providers>
        <Cursor />
        <RippleListener />
      </body>
    </html>
  );
}
