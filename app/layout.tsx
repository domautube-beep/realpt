import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RealPT — 확신 있는 리서치, 근거 있는 결과물",
  description: "물어보면 조사해서, 왜 이게 맞는지 알려주고, 보고서까지 만들어주는 AI 리서치 도구",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
