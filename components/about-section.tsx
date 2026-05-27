"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { User, Calendar, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

function AnimatedNumber({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const count = useMotionValue(0)
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      })
      return () => controls.stop()
    }
  }, [isInView, value, count, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  )
}

const features = [
  {
    icon: Calendar,
    number: 3,
    suffix: "+",
    title: "年 AI 行业经验",
    description: "从模型应用到产品落地，专注 LLM 和 Agent 领域",
    color: "#6366F1",
  },
  {
    icon: Github,
    number: 12,
    suffix: "",
    title: "个公开项目",
    description: "GitHub 累计 500+ stars，持续输出开源工具",
    color: "#FF6B7A",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center order-2 md:order-1"
        >
          <motion.div
            whileHover={{ scale: 1.02, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative w-full max-w-[340px] md:max-w-[400px] lg:max-w-[450px] aspect-square"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#FF6B7A] border-3 border-black rounded-full" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#FDB927] border-3 border-black rounded-full" />
            <div className="absolute top-1/2 -right-8 w-8 h-8 bg-[#2F81F7] border-2 border-black rounded-full" />

            <div className="relative w-full h-full border-[4px] border-black rounded-full overflow-hidden bg-[#FF6B6B] shadow-[-12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[-16px_16px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300">
              {/* ⚠️ 待替换为 Apologizer 实际头像 */}
              <img
                src="/images/about-me.svg"
                alt="Apologizer - AI 从业者"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white border-2 border-black rounded-full px-4 py-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-bold text-[#0B0B0B]">在线创作中</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 md:space-y-8 order-1 md:order-2"
        >
          <div>
            <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] font-bold mb-4 md:mb-6 tracking-tight">
              这个网站背后，
              <br />
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#2F81F7] text-white px-3 py-1 inline-block mt-2 rounded-sm"
              >
                是谁？
              </motion.span>
            </h2>

            <p className="text-[#393939] text-[16px] md:text-[18px] font-medium leading-[28px] md:leading-[32px]">
              我不是科班程序员，也不是传统技术专家。我是一个对 AI 充满好奇心的探索者 —— 从第一次用 GPT-3 写代码开始，就迷上了这种「和机器对话就能创造东西」的感觉。
            </p>
          </div>

          <div className="space-y-5 md:space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-4 items-start group"
              >
                <div
                  className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border-[3px] border-black rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-[18px] md:text-[22px] font-bold mb-1 text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors">
                    <AnimatedNumber value={feature.number} suffix={feature.suffix} duration={2 + index * 0.3} />
                    {feature.title}
                  </h3>
                  <p className="text-[#393939] text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] font-medium">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.5 }}>
            <Button asChild className="bg-[#0B0B0B] text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-5 px-8 md:py-[22px] md:px-[48px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[200px] border-2 border-black transition-all duration-200 btn-press">
              <a href="#skills">
                <User className="w-5 h-5 mr-2" />
                了解更多
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
