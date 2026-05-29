"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Bot, MessageSquare, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PersonaStudioDrawer } from "@/components/persona-studio-drawer"

const projects = [
  {
    id: "persona-studio",
    title: "Persona Studio",
    titleZh: "角色工坊",
    description:
      "基于 Dify 搭建的轻量数据工具，输入角色与场景，批量生成带语气的问答对训练数据。专为 AI 训练师的冷启动数据构造场景设计，一键输出标准化 JSON，直接接入 SFT 训练流程。",
    tags: ["Agent", "数据生成"],
    icon: Bot,
    bgColor: "#6366F1",
    stats: "Dify 应用 · Prompt Engineering 实践",
    image: "/images/persona-studio.png",
    links: { demo: "#", github: "#" },
  },
  {
    id: "prompt-hub",
    title: "FUPAN HOUSE",
    titleZh: "复盘小屋",
    description:
      "一个陪你慢慢看清关系的 AI APP。不评判、不催促、不给答案——情绪进来,洞察由你自己说出。专注关系复盘:伴侣冲突、朋友关系、家庭矛盾。",
    tags: ["AI 产品", "心理陪伴"],
    icon: MessageSquare,
    bgColor: "#2F81F7",
    stats: "内测中",
    links: { demo: "#", github: "#" },
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function PortfolioSection() {
  const [personaDrawerOpen, setPersonaDrawerOpen] = useState(false)

  return (
    <section id="portfolio" className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <PersonaStudioDrawer open={personaDrawerOpen} onClose={() => setPersonaDrawerOpen(false)} />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[52px] md:leading-[60px] font-bold mb-4 md:mb-6 tracking-tight">
            精选
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FDB927] text-[#0B0B0B] px-3 py-1 inline-block mx-2 rounded-sm"
            >
              作品
            </motion.span>
          </h2>
          <p className="text-[#393939] text-[16px] md:text-[18px] font-medium leading-[28px] md:leading-[32px] max-w-2xl mx-auto">
            从个人工具到开源项目，每个作品都解决了一个真实的问题
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-8 md:space-y-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`group grid md:grid-cols-2 bg-white border-[3px] border-black rounded-[32px] overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300`}
            >
              <div className={`p-6 md:p-10 lg:p-12 flex flex-col justify-center bg-white ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center border-3 border-black"
                    style={{ backgroundColor: project.bgColor }}
                  >
                    <project.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <span className="text-[14px] md:text-[16px] font-bold text-[#717171]">
                    {project.stats}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="inline-block bg-black text-white text-[12px] md:text-[13px] font-semibold px-3 py-1.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-[22px] md:text-[28px] lg:text-[32px] font-bold mb-2 leading-[32px] md:leading-[40px] text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors">
                  {project.titleZh}
                </h3>
                <p className="text-[13px] md:text-[14px] text-[#717171] font-medium mb-4 uppercase tracking-wide">
                  {project.title}
                </p>

                <p className="text-[15px] md:text-[17px] lg:text-[18px] text-[#393939] mb-6 md:mb-8 leading-[26px] md:leading-[30px] font-medium">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 md:gap-4">
                  {project.id === "persona-studio" ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setPersonaDrawerOpen(true)}
                      className="bg-white border-[3px] border-black hover:bg-gray-50 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-xl py-4 px-5 md:px-6 text-[14px] md:text-[15px] font-semibold h-auto btn-press transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      在线体验
                    </Button>
                  ) : (
                    <Button
                      asChild
                      variant="outline"
                      className="bg-white border-[3px] border-black hover:bg-gray-50 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-xl py-4 px-5 md:px-6 text-[14px] md:text-[15px] font-semibold h-auto btn-press transition-all duration-200"
                    >
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        在线体验
                      </a>
                    </Button>
                  )}

                  <Button
                    asChild
                    className="bg-black text-white hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-xl py-4 px-5 md:px-6 text-[14px] md:text-[15px] font-semibold h-auto btn-press transition-all duration-200"
                  >
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      源码
                    </a>
                  </Button>
                </div>
              </div>

              <div
                className={`relative overflow-hidden min-h-[280px] md:min-h-[420px] lg:min-h-[480px] ${index % 2 === 1 ? "md:order-1" : ""}`}
                style={{ backgroundColor: project.bgColor }}
              >
                {"image" in project && project.image ? (
                  <img
                    src={project.image}
                    alt={project.titleZh}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full" />
                      <div className="absolute bottom-20 right-20 w-32 h-32 bg-white rounded-full" />
                      <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-32 h-32 md:w-40 md:h-40 bg-white/20 backdrop-blur-sm border-3 border-white/50 rounded-2xl flex items-center justify-center mx-auto">
                          <project.icon className="w-16 h-16 md:w-20 md:h-20 text-white" />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex justify-center mt-12 md:mt-16"
        >
          <Button
            asChild
            variant="outline"
            className="bg-white border-[3px] border-black hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-5 px-8 md:px-10 text-[16px] md:text-[18px] font-semibold h-auto btn-press transition-all duration-200 group"
          >
            <a href="#" className="flex items-center gap-2">
              查看所有项目
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
