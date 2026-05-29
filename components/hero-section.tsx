"use client"

import { useRef } from "react"
import { FolderOpen, Mail, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"

function HighlightBlock({
  children,
  color,
  delay = 0,
}: {
  children: React.ReactNode
  color: "red" | "blue" | "yellow" | "indigo"
  delay?: number
}) {
  const colorMap = {
    red: "bg-[#FF6B7A]",
    blue: "bg-[#2F81F7]",
    yellow: "bg-[#FDB927]",
    indigo: "bg-[#6366F1]",
  }

  return (
    <motion.span
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0 0 0)" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`${colorMap[color]} text-white px-3 py-1 inline-block rounded-sm`}
    >
      {children}
    </motion.span>
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -5])
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 5])

  return (
    <section
      id="home"
      ref={containerRef}
      className="container mx-auto px-4 pt-8 md:pt-12 pb-16 md:pb-24"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 order-2 md:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#F5F5F5] border-2 border-black rounded-full px-4 py-2"
          >
            <Sparkles className="w-4 h-4 text-[#FF6B7A]" />
            <span className="text-sm font-semibold text-[#393939]">
              数据 / Prompt / 产品评测 / 内容创作
            </span>
          </motion.div>

          <h1 className="text-[36px] leading-[44px] sm:text-[42px] sm:leading-[52px] md:text-[56px] md:leading-[68px] lg:text-[64px] lg:leading-[78px] font-extrabold tracking-tight">
            你好，我是 <br className="md:hidden" />
            <HighlightBlock color="red" delay={0.3}>
              Apologizer
            </HighlightBlock>
            <br />
            一个在 <br className="md:hidden" />
            <HighlightBlock color="blue" delay={0.5}>
              AI 浪潮
            </HighlightBlock>
            中探索的从业者
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#393939] text-[16px] md:text-[18px] font-medium leading-[28px] md:leading-[32px] max-w-xl"
          >
            用数据和反馈塑造模型，用脚步和文字记录世界。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5 pt-4"
          >
            <Button
              asChild
              className="bg-[#0B0B0B] text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-5 px-8 md:py-[22px] md:px-[48px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[200px] border-2 border-black transition-all duration-200 btn-press"
            >
              <a href="#portfolio">
                <FolderOpen className="w-5 h-5 mr-2" />
                查看作品
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="bg-white border-[3px] border-black hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-5 px-8 md:py-[22px] md:px-[48px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[200px] text-[#0B0B0B] transition-all duration-200 btn-press"
            >
              <a href="#footer">
                <Mail className="w-5 h-5 mr-2" />
                联系我
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Content - Avatar Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center md:justify-end order-1 md:order-2"
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ rotateX, rotateY }}
            whileHover={{ rotateX: -3, rotateY: 5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-[320px] md:max-w-[380px] lg:max-w-[420px] aspect-square bg-[#FDB927] border-4 border-black rounded-[32px] overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300"
          >
            <div className="absolute top-4 right-4 w-12 h-12 bg-white border-3 border-black rounded-full flex items-center justify-center z-10">
              <Sparkles className="w-6 h-6 text-[#FF6B7A]" />
            </div>

            <div className="absolute bottom-4 left-4 z-10 bg-white border-2 border-black rounded-xl px-4 py-2">
              <p className="text-[12px] font-bold text-[#0B0B0B]">🎯 持续学习中</p>
            </div>

            <img
              src="/images/图11.png"
              alt="Apologizer - AI 从业者"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
