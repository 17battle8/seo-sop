import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEO SOP - 工具站出海管理系统",
  description: "一个系统管理你从想法到排名的全部工作",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}