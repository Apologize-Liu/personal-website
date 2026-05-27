import type React from "react"
import type { Metadata, Viewport } from "next"

import "./globals.css"

import { Onest } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

// Initialize Onest font with expanded weights for better typography
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap", // 优化字体加载，避免FOIT
})

// SEO 元数据 - 更新为 Apologizer 作品集
export const metadata: Metadata = {
  title: "Apologizer | AI 从业者 · 个人作品集",
  description: "你好，我是 Apologizer，一个在 AI 浪潮中探索的从业者。专注于大模型应用、Agent 开发和 AI 产品设计。也在代码之外的路上，收集世界的风景。",  
  keywords: ["AI", "人工智能", "Agent", "Prompt", "LLM", "内容创作", "技术分享", "Apologizer"],
  authors: [{ name: "Apologizer" }],
  creator: "Apologizer",
  publisher: "Apologizer",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://apologizer.dev", // 暂时占位，需根据实际域名更新
    title: "Apologizer | AI 从业者的分享空间",
    description: "你好，我是 Apologizer，一个在 AI 浪潮里探索的从业者。这里有我对 AI 的观察、学习的笔记，以及一些关于成长的零碎记录。",
    siteName: "Apologizer",
    // images: [
    //   {
    //     url: "/og-image.png",
    //     width: 1200,
    //     height: 630,
    //     alt: "Apologizer - AI 从业者的分享空间",
    //   },
    // ], // 暂时注释掉，需准备 OG 图片后取消
  },
  twitter: {
    card: "summary_large_image",
    title: "Apologizer | AI 从业者的分享空间",
    description: "你好，我是 Apologizer，一个在 AI 浪潮里探索的从业者。",
    creator: "@apologizer", // 如果有 Twitter 账号可更新
    // images: ["/og-image.png"], // 暂时注释掉
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    // google: "your-google-verification-code", // 如需 Google Search Console 验证可添加
  },
}

// Viewport 配置
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body 
        className={`${onest.variable} font-sans antialiased overflow-x-hidden`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
