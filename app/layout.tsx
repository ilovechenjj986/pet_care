import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paw Spa 寵物洗護",
  description: "Paw Spa 提供犬貓洗澡、美容修剪、皮毛護理與到府接送服務。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
