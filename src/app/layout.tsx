/**
 * 根布局组件 — 设置 HTML 文档结构和全局元数据
 */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "我的 Chatbot",
  description: "个人风格 Chatbot",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
