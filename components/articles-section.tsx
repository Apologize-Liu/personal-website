"use client"

import { motion } from "framer-motion"
import { Pencil, Clock, ArrowRight } from "lucide-react"

const articles = [
  {
    id: 1,
    title: "如何用 Claude 3 搭建一个能主动提醒你的个人知识库 Agent",
    category: "AI 实战",
    date: "2024年12月",
    readTime: "12 分钟",
    color: "#FF6B7A",
  },
  {
    id: 2,
    title: "Prompt 工程进阶：让 LLM 输出稳定 JSON 的 5 种方法",
    category: "技术拆解",
    date: "2024年12月",
    readTime: "8 分钟",
    color: "#2F81F7",
  },
  {
    id: 3,
    title: "2024 年我常用的 AI 工具清单：从写作到编程",
    category: "工具推荐",
    date: "2024年11月",
    readTime: "10 分钟",
    color: "#6366F1",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function ArticlesSection() {
  return (
    <section id="articles" className="container mx-auto px-4 py-16 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 md:mb-10"
        >
          <h2 className="text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-bold tracking-tight">
            最近在
            <span className="bg-[#FF6B7A] text-white px-2 py-1 rounded-sm mx-1">想些什么</span>
          </h2>

          <a
            href="#"
            className="inline-flex items-center gap-1 text-[14px] md:text-[15px] font-semibold text-[#0B0B0B] hover:text-[#FF6B7A] transition-colors group"
          >
            查看全部
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {articles.map((article) => (
            <motion.article
              key={article.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group bg-white border-[3px] border-black rounded-[24px] p-5 md:p-6 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 cursor-pointer"
            >
              <span
                className="inline-block text-white text-[11px] md:text-[12px] font-bold px-2.5 py-1 rounded-md mb-3"
                style={{ backgroundColor: article.color }}
              >
                {article.category}
              </span>

              <h3 className="text-[16px] md:text-[18px] font-bold leading-[24px] md:leading-[28px] text-[#0B0B0B] group-hover:text-[#FF6B7A] transition-colors mb-4 line-clamp-2">
                {article.title}
              </h3>

              <div className="flex items-center gap-3 text-[12px] md:text-[13px] text-[#717171]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                <span>{article.date}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
