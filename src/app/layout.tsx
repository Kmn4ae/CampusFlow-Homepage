import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://km4-brothers.web.app"), // 도메인을 연결하면 바꾼다
  title: "KM4 BROTHERS",
  description: "KM4 BROTHERS는 학생회 회계 서비스 CampusFlow를 만듭니다.",
  openGraph: { type: "website", locale: "ko_KR", siteName: "KM4 BROTHERS" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f5f7f5", // globals.css의 --color-page와 같은 값
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard (SIL OFL). CampusFlow-Web과 같은 버전 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
          integrity="sha384-2nNKoOPayicGa+aRguOQuiZP+RqQ4G3jalfDeOgftkKD7zBM2gJXTwcFqCZltdv0"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="bg-page text-ink antialiased">{children}</body>
    </html>
  );
}
