"use client"

import { motion } from "framer-motion"
import { FileText, Sparkles, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"

const experiences = [
  {
    id: "ai-trainer",
    period: "2025.5 - 至今",
    title: "AI 训练师",
    company: "大模型训练团队",
    description: [
      "模型训练 — SFT/偏好数据构造、标注规范设计、Badcase 分析与迭代",
      "Prompt 工程 — System Prompt 设计、上下文构造、复杂任务拆解与调优",
      "模型评测 — 评测集设计、自动与人工评测结合、版本回归与效果归因",
      "用数据和反馈持续塑造模型的行为与输出质量。",
    ],
    icon: Sparkles,
    color: "#6366F1",
  },
  {
    id: "wireless-engineer",
    period: "2020.8 - 2025.4",
    title: "无线通信工程师",
    company: "通信设备企业",
    description:
      "5 年专注于 5G 基站调测与无线网络性能优化，覆盖现网部署、参数调优、KPI 分析与故障定位。在大规模复杂系统中训练出的工程直觉，如今正迁移到大模型的\"调测\"工作中。",
    icon: Radio,
    color: "#2F81F7",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#0B0B0B] py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-white pt-0 md:pt-12 md:sticky md:top-8 self-start"
          >
            <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[48px] md:leading-[56px] lg:text-[56px] lg:leading-[64px] font-bold mb-4 md:mb-6 tracking-tight">
              我的
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#6366F1] text-white px-3 py-1 inline-block mx-2 rounded-sm"
              >
                工作
              </motion.span>
              经历
            </h2>

            <p className="text-gray-400 mb-6 md:mb-8 leading-[26px] md:leading-[32px] text-[16px] md:text-[18px] font-medium">
              从 5 年无线通信工程师，到 AI 训练师。<br className="hidden md:block" />
              从调试信号，到调教模型 —— 我一直在做同一件事：让复杂系统更好地服务于人。
            </p>

            <p className="text-gray-500 mb-8 md:mb-10 leading-[24px] md:leading-[28px] text-[14px] md:text-[16px]">
              通信工程的背景让我习惯用系统思维拆解问题，而 AI 训练让我学会用数据和反馈塑造模型的行为。两段经历都在告诉我：技术的价值，最终要落在"被理解"和"被使用"上。
            </p>

            <Button
              asChild
              className="bg-white text-[#0B0B0B] hover:bg-gray-100 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] rounded-xl py-5 px-8 md:py-[22px] md:px-[48px] text-[15px] md:text-[17px] font-semibold h-auto w-full sm:w-auto sm:min-w-[200px] border-2 border-white transition-all duration-200 btn-press"
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FileText className="w-5 h-5 mr-2" />
                下载简历
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-5 md:space-y-6"
          >
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group bg-white border-[3px] border-black rounded-[28px] overflow-hidden hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] transition-all duration-300"
              >
                <div className="flex items-center justify-between px-5 md:px-7 pt-5 md:pt-7 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[14px] md:text-[16px] font-bold text-[#717171] bg-gray-100 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <div
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: exp.color }}
                  >
                    <exp.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>

                <div className="border-t-[3px] border-black mx-5 md:mx-7" />

                <div className="px-5 md:px-7 pb-5 md:pb-7 pt-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-3">
                    <h3 className="text-[18px] md:text-[22px] leading-[26px] md:leading-[30px] font-bold text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors">
                      {exp.title}
                    </h3>
                    <span className="hidden sm:block text-gray-400">·</span>
                    <span className="text-[14px] md:text-[16px] text-[#717171] font-medium">
                      {exp.company}
                    </span>
                  </div>

                  {Array.isArray(exp.description) ? (
                    <div className="space-y-2">
                      {exp.description.map((line) => (
                        <p
                          key={line}
                          className="text-[#393939] text-[14px] md:text-[16px] leading-[24px] md:leading-[28px] font-medium"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#393939] text-[14px] md:text-[16px] leading-[24px] md:leading-[28px] font-medium">
                      {exp.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
