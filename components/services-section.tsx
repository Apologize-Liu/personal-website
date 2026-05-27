"use client"

import { motion } from "framer-motion"
import { Mail, Zap, BookOpen, Rocket, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"

// 内容支柱数据
const contentPillars = [
  {
    id: "ai-practice",
    title: "AI 实战分享",
    description:
      "拆解最新的 Agent 实践、Prompt 工程技巧、RAG 优化方案。不只是讲概念，更多是踩过的坑和实际可行的代码。",
    icon: Zap,
    color: "#FF6B7A",
    image: "/images/ai-practice.svg", // 暂时保留原路径，需替换
    tags: ["Agent", "Prompt", "RAG"],
  },
  {
    id: "learning",
    title: "学习方法论",
    description:
      "分享我如何保持学习的节奏、知识管理的心得、以及从 0 到 1 掌握新技能的完整路径。学习本身就是一门手艺。",
    icon: BookOpen,
    color: "#2F81F7",
    image: "/images/learning.svg", // 暂时保留原路径，需替换
    tags: ["笔记", "效率", "成长"],
  },
  {
    id: "growth",
    title: "个人成长",
    description:
      "职业选择的思考、面对技术变化的焦虑、以及对「创造力」和「技术」关系的个人理解。",
    icon: Rocket,
    color: "#6366F1",
    image: "/images/growth.svg", // 暂时保留原路径，需替换
    tags: ["思考", "随笔", "生活"],
  },
  {
    id: "tools",
    title: "工具与资源",
    description:
      "亲测好用的开发工具、提升效率的神器、以及那些让我省下半个小时调试时间的资源合集。",
    icon: Wrench,
    color: "#FDB927",
    image: "/images/tools.svg", // 暂时保留原路径，需替换
    tags: ["工具", "资源", "推荐"],
  },
]

// 动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ServicesSection() {
  return (
    <section id="about" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[52px] md:leading-[60px] font-bold mb-4 md:mb-6 tracking-tight">
              我在分享
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FF6B7A] text-white px-3 py-1 inline-block mx-2 rounded-sm"
              >
                什么
              </motion.span>
            </h2>
            <p className="text-[#393939] text-[16px] md:text-[18px] lg:text-[20px] font-medium leading-[28px] md:leading-[32px] max-w-2xl mx-auto">
              这里是我的四个内容支柱 —— 也是我在 AI 领域持续输出的方向。
            </p>
          </motion.div>

          {/* Content Pillars Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {contentPillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                variants={itemVariants}
                className="group bg-white border-[3px] border-black rounded-[32px] overflow-hidden hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 flex flex-col"
              >
                {/* Image Area with Placeholder Icon */}
                <div
                  className="mb-6 -mx-[3px] -mt-[3px] overflow-hidden rounded-t-[29px] h-[200px] md:h-[240px] flex items-center justify-center"
                  style={{ backgroundColor: pillar.color + "20" }} // 20% opacity
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ backgroundColor: pillar.color }}
                    >
                      <pillar.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                    <p className="text-[12px] text-[#717171]">
                      {/* ⚠️ 此处需替换为实际配图 */}
                      配图占位
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 md:px-8 pb-8 flex-1 flex flex-col">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] font-semibold px-2 py-1 rounded-md border-2 border-black"
                        style={{ backgroundColor: pillar.color + "30" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-[22px] md:text-[26px] leading-[32px] md:leading-[36px] font-bold mb-3 text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-[15px] md:text-[17px] leading-[26px] md:leading-[28px] font-medium text-[#393939] flex-1">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              variants={itemVariants}
              className="bg-[#FDB927] border-[3px] border-black rounded-[32px] p-6 md:p-10 flex flex-col items-center justify-center text-center min-h-[420px] md:min-h-[480px] relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300"
            >
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-black rounded-full" />
              <div className="absolute bottom-6 left-6 w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>

              <div className="relative z-10">
                <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-[24px] md:text-[28px] leading-[32px] md:leading-[40px] font-bold mb-4 text-[#0B0B0B]">
                  想约稿/合作？
                </h3>

                <p className="text-[15px] md:text-[18px] leading-[26px] md:leading-[30px] font-medium text-[#393939] mb-6 md:mb-8 max-w-[280px]">
                  如果你有技术内容创作、AI 产品评测或开发者社区合作的需求，欢迎联系我。
                </p>

                <Button
                  asChild
                  className="bg-black text-white hover:bg-[#0B0B0B] hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] rounded-[16px] px-8 md:px-12 py-5 md:py-6 font-semibold text-[16px] md:text-[18px] w-full max-w-[280px] h-auto border-2 border-black transition-all duration-200 btn-press"
                >
                  <a href="#contact">
                    <Mail className="w-5 h-5 mr-2" />
                    联系我
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
