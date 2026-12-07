import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Gowun_Batang } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

// 이름·영문 문구용 세리프 (로고 느낌과 맞춤)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// 한글 소개 문구용 바탕체
const gowun = Gowun_Batang({
  weight: ["400", "700"],
  variable: "--font-gowun",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.studio}`,
  description: profile.bio,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7faff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${cormorant.variable} ${gowun.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
