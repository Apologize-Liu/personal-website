"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Send, CheckCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    // 模拟提交延迟
    await new Promise((resolve) => setTimeout(resolve, 800))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#FDB927] border-[3px] border-black rounded-[32px] p-6 md:p-10 lg:p-12 relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 md:w-32 md:h-32 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-6 left-6 md:top-8 md:left-8">
        <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-black/20" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Icon */}
        <div className="w-16 h-16 md:w-20 md:h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]">
          <Mail className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </div>

        {/* Header */}
        <h3 className="text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] font-bold text-[#0B0B0B] mb-3">
          订阅我的 Newsletter
        </h3>
        <p className="text-[#393939] text-[15px] md:text-[17px] leading-[26px] md:leading-[30px] font-medium mb-6 md:mb-8 max-w-xl mx-auto">
          每周一封，分享我对 AI 的观察、新工具的尝试，以及学习路上的思考。
          <br className="hidden md:block" />
          不群发，不贩卖焦虑，只有真诚的分享。
        </p>

        {/* Form */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-lg mx-auto"
          >
            <div className="relative flex-1">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-[3px] border-black rounded-xl px-4 md:px-5 h-12 md:h-14 text-[15px] md:text-[16px] placeholder:text-gray-500 bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:translate-y-[1px] focus:translate-x-[1px] transition-all"
                aria-label="输入你的邮箱地址"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-black text-white hover:bg-[#0B0B0B] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] rounded-xl px-6 md:px-8 h-12 md:h-14 text-[15px] md:text-[16px] font-semibold border-2 border-black btn-press transition-all duration-200 sm:w-auto w-full"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  提交中...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  立即订阅
                </span>
              )}
            </Button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-3 text-[#0B0B0B] bg-white border-[3px] border-black rounded-xl px-6 py-4 max-w-md mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="font-bold text-[16px] md:text-[18px]">
              订阅成功！感谢你的关注 🎉
            </span>
          </motion.div>
        )}

        {/* Privacy Note */}
        <p className="text-[12px] md:text-[13px] text-[#393939]/70 mt-4 md:mt-5">
          你的邮箱只用于发送 Newsletter，可随时取消订阅。
        </p>
      </div>
    </motion.div>
  )
}
