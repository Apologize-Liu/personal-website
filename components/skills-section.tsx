"use client"

import { motion } from "framer-motion"
import { Mail, Brain, Bot, Database, Lightbulb, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const skills = [
  {
    id: "data-engineering",
    title: "数据工程",
    description: "标注规范设计、标注员管理、数据清洗与质量校验、Pipeline 搭建",
    icon: Brain,
    color: "#FF6B7A",
    tags: ["Data Annotation", "Labeling Guidelines", "Quality Control"],
  },
  {
    id: "prompt-engineering",
    title: "提示词工程",
    description: "Prompt 设计与迭代、上下文构造、Few-shot 示例选取、System Prompt 调优",
    icon: Bot,
    color: "#2F81F7",
    tags: ["Prompt Engineering", "Context Engineering", "Few-shot"],
  },
  {
    id: "rag",
    title: "RAG 与知识库",
    description: "向量检索、文档处理、混合搜索、知识图谱构建",
    icon: Database,
    color: "#6366F1",
    tags: ["Vector Search", "Document Processing", "Knowledge Graph"],
  },
  {
    id: "model-evaluation",
    title: "模型评测",
    description: "评测集设计、自动评测与人工评测结合、Benchmark 选型、回归测试体系",
    icon: Lightbulb,
    color: "#FDB927",
    tags: ["Eval Design", "Benchmark", "Human Eval", "A/B Test"],
  },
  {
    id: "toolchain",
    title: "工具链",
    description: "提效工具开发与应用",
    icon: Code2,
    color: "#FF6B6B",
    tags: ["Python", "Git", "API", "Agent"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function SkillsSection() {
  return (
    <section id="skills" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[52px] md:leading-[60px] font-bold mb-4 md:mb-6 tracking-tight">
              我的专业
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FF6B7A] text-white px-3 py-1 inline-block mx-2 rounded-sm"
              >
                技能矩阵
              </motion.span>
            </h2>
            <p className="text-[#393939] text-[16px] md:text-[18px] lg:text-[20px] font-medium leading-[28px] md:leading-[32px] max-w-2xl mx-auto">
              用数据和反馈塑造模型的"人格"与"能力"
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.id}
                variants={itemVariants}
                className="group bg-white border-[3px] border-black rounded-[32px] overflow-hidden hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 flex flex-col"
              >
                <div
                  className="mb-6 -mx-[3px] -mt-[3px] overflow-hidden rounded-t-[29px] h-[180px] md:h-[200px] flex items-center justify-center"
                  style={{ backgroundColor: skill.color + "15" }}
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 border-3 border-black"
                      style={{ backgroundColor: skill.color }}
                    >
                      <skill.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                    <p className="text-[12px] text-[#717171]">⚠️ 待替换为定制插画</p>
                  </div>
                </div>

                <div className="px-6 md:px-8 pb-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2 py-1 rounded-md border-2 border-black"
                        style={{ backgroundColor: skill.color + "20" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-[22px] md:text-[26px] leading-[32px] md:leading-[36px] font-bold mb-3 text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors">
                    {skill.title}
                  </h3>

                  <p className="text-[15px] md:text-[17px] leading-[26px] md:leading-[28px] font-medium text-[#393939] flex-1">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={itemVariants}
              className="bg-[#FDB927] border-[3px] border-black rounded-[32px] p-6 md:p-10 flex flex-col items-center justify-center text-center min-h-[380px] md:min-h-[420px] relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300"
            >
              <div className="absolute top-4 right-4 w-8 h-8 bg-black rounded-full" />
              <div className="absolute bottom-6 left-6 w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>

              <div className="relative z-10">
                <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-[24px] md:text-[28px] leading-[32px] md:leading-[40px] font-bold mb-4 text-[#0B0B0B]">
                  有合作想法？
                </h3>

                <p className="text-[15px] md:text-[18px] leading-[26px] md:leading-[30px] font-medium text-[#393939] mb-6 md:mb-8 max-w-[280px]">
                  如果你有 AI 项目、技术咨询或内容合作的需求，欢迎联系我
                </p>

                <Button
                  asChild
                  className="bg-black text-white hover:bg-[#0B0B0B] hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] rounded-[16px] px-8 md:px-12 py-5 md:py-6 font-semibold text-[16px] md:text-[18px] w-full max-w-[280px] h-auto border-2 border-black transition-all duration-200 btn-press"
                >
                  <a href="#footer">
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
