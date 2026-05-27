"use client"

import { motion } from "framer-motion"
import { MessageSquare } from "lucide-react"

// 读者反馈数据
const testimonials = [
  {
    id: 1,
    content:
      "Apologizer 的 Prompt 教程是我看过最实用的。不是那种泛泛而谈的'你要学会提问'，而是具体到'如何设计一个让 GPT 保持角色一致性的系统提示'。跟着做了，效果立竿见影。",
    author: "李明",
    role: "产品经理",
    avatar: "👨‍💼",
  },
  {
    id: 2,
    content:
      "作为一个非技术背景的运营，一直觉得 AI 离自己很远。但 Apologizer 的文章让我发现，原来只需要一点点学习，就能用 Claude 帮我处理 80% 的重复性文案工作。",
    author: "Sarah",
    role: "市场运营",
    avatar: "👩‍💻",
  },
  {
    id: 3,
    content:
      "很少见到能把技术原理讲得这么清楚的创作者。Agent 那篇文章看了三遍，每次都有新收获。已经开始按照里面的思路搭建自己的个人助手了。",
    author: "王磊",
    role: "前端开发者",
    avatar: "👨‍🔧",
  },
]

// 动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function TestimonialsSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[52px] md:leading-[60px] font-bold mb-4 md:mb-6 tracking-tight">
            读者的
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#2F81F7] text-white px-3 py-1 inline-block mx-2 rounded-sm"
            >
              真实反馈
            </motion.span>
          </h2>
          <p className="text-[#717171] text-[16px] md:text-[18px] max-w-xl mx-auto leading-[26px] md:leading-[30px]">
            感谢每一位给我留言的朋友，你们的反馈是我持续创作的动力。
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="group bg-white border-[3px] border-black rounded-[28px] p-6 md:p-8 relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-2 md:-top-5 md:-left-3 w-10 h-10 md:w-12 md:h-12 bg-[#FF6B7A] border-2 border-black rounded-full flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <MessageSquare className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>

              {/* Content */}
              <div className="pt-4">
                <p className="text-[15px] md:text-[17px] leading-[26px] md:leading-[30px] text-[#393939] font-medium mb-6 md:mb-8">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t-2 border-gray-100">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 border-2 border-black rounded-full flex items-center justify-center text-xl md:text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[16px] md:text-[18px] text-[#0B0B0B]">
                      {testimonial.author}
                    </div>
                    <div className="text-[#717171] text-[13px] md:text-[14px]">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-[#717171] text-[14px] md:text-[16px] mb-4">
            有反馈或想交流？欢迎随时联系我
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#0B0B0B] font-bold hover:text-[#FF6B7A] transition-colors underline underline-offset-4"
          >
            发送消息 →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
