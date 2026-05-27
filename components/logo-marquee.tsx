"use client"

import { motion } from "framer-motion"

const techStack = [
  { name: "Claude", icon: "🤖", color: "#CC785C" },
  { name: "GPT", icon: "🧠", color: "#10A37F" },
  { name: "Gemini", icon: "✨", color: "#4285F4" },
  { name: "LangSmith", icon: "📊", color: "#1C3C3C" },
  { name: "Python", icon: "🐍", color: "#3776AB" },
  { name: "Git", icon: "📦", color: "#F05032" },
  { name: "Label Studio", icon: "🏷️", color: "#FF7557" },
  { name: "Feishu", icon: "💬", color: "#3370FF" },
]

function TechBadge({ tool }: { tool: typeof techStack[0] }) {
  return (
    <div className="flex items-center gap-3 bg-white border-[3px] border-black rounded-full px-6 py-3 mx-4 hover:scale-105 transition-transform duration-200">
      <span className="text-2xl" aria-hidden="true">{tool.icon}</span>
      <span className="text-[18px] font-bold text-[#0B0B0B] whitespace-nowrap">{tool.name}</span>
    </div>
  )
}

export function LogoMarquee() {
  const repeatedTech = [...techStack, ...techStack, ...techStack, ...techStack]

  return (
    <section className="overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-[14px] md:text-[16px] font-medium text-[#717171]"
        >
          我日常使用的模型与工具
        </motion.p>
      </div>

      <div className="relative overflow-hidden bg-black py-10 md:py-14 -rotate-[5deg] mt-16 mb-12 md:mt-24 md:mb-20 min-w-[120vw] -mx-[10vw] left-0 marquee-container">
        <div className="absolute top-2 left-[50%] -translate-x-[50%] text-white/20 text-[12px] font-bold tracking-widest uppercase">
          Tech Stack
        </div>

        <div className="flex items-center animate-marquee whitespace-nowrap py-2">
          {repeatedTech.map((tool, index) => (
            <TechBadge key={`${tool.name}-${index}`} tool={tool} />
          ))}
        </div>

        <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  )
}
