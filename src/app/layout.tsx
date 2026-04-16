import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BibleCoaching – 성경 인물과 대화해 보세요",
  description:
    "AI 기반 성경 인물 코칭 앱. 다윗, 에스더, 바울 등 성경 속 인물과 실시간으로 대화하며 코칭을 받아보세요.",
  keywords: ["성경", "코칭", "AI", "청소년", "수련회", "다윗", "바울", "에스더"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#fcf9f4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${plusJakartaSans.variable} ${beVietnamPro.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
