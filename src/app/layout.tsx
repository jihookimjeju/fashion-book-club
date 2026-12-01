import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { BRAND } from "@/lib/brand";
import "./globals.css";

// 본문: 읽기 편한 Noto Sans KR (한글 글꼴은 커서 미리 불러오지 않습니다).
// 제목(문래러)은 globals.css 의 @font-face 에서 눈누 CDN 으로 불러옵니다.
const body = Noto_Sans_KR({ weight: ["400", "700", "900"], subsets: ["latin"], variable: "--font-body", preload: false });

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.slogan}`,
  description: `${BRAND.tagline}. ${BRAND.intro}`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // 글꼴 변수(--font-body)는 :root 의 글꼴 토큰이 읽을 수 있도록 html 에 붙입니다.
    <html lang="ko" className={body.variable}>
      <head>
        {/* 제목 글꼴 서버에 미리 연결해 두면 첫 화면 글씨가 조금 더 빨리 바뀝니다 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
