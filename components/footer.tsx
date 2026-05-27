"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Github, Send, CheckCircle, Sun, Moon, ArrowUpRight } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

type SocialLink =
  | {
      name: string
      icon: React.ReactNode
      type: "link"
      href: string
    }
  | {
      name: string
      icon: React.ReactNode
      type: "qr"
      qrImage: string
      qrLabel: string
    }

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    type: "link",
    href: "https://github.com/Apologize-Liu",
    icon: <Github className="w-5 h-5" />,
  },
  {
    name: "抖音",
    type: "qr",
    qrImage: "/qrcode/douyin.png",
    qrLabel: "扫码关注抖音",
    icon: "🎵",
  },
  {
    name: "知乎",
    type: "link",
    href: "#",
    icon: "💡",
  },
  {
    name: "小红书",
    type: "qr",
    qrImage: "/qrcode/xiaohongshu.png",
    qrLabel: "扫码关注小红书",
    icon: "📕",
  },
  {
    name: "Bilibili",
    type: "link",
    href: "https://space.bilibili.com/65318194?spm_id_from=333.337.0.0",
    icon: "📺",
  },
  {
    name: "微信公众号",
    type: "link",
    href: "#",
    icon: "📱",
  },
]

function useTouchDevice() {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)")
    const update = () => setIsTouch(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return isTouch
}

function QrPopover({
  social,
  iconContent,
  iconButtonClass,
}: {
  social: Extract<SocialLink, { type: "qr" }>
  iconContent: React.ReactNode
  iconButtonClass: string
}) {
  const [showQr, setShowQr] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const isTouch = useTouchDevice()

  useEffect(() => {
    if (!isTouch || !showQr) return

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowQr(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isTouch, showQr])

  const handleMouseEnter = () => {
    if (!isTouch) setShowQr(true)
  }

  const handleMouseLeave = () => {
    if (!isTouch) setShowQr(false)
  }

  const handleClick = () => {
    if (isTouch) setShowQr((prev) => !prev)
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={handleClick}
        className={iconButtonClass}
        aria-label={`${social.name} 二维码`}
        aria-expanded={showQr}
        title={isTouch ? `点击查看${social.qrLabel}` : social.qrLabel}
      >
        {iconContent}
      </button>

      <div
        role="tooltip"
        aria-hidden={!showQr}
        className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-[60] w-[248px] transition-all duration-200 ease-out ${
          showQr
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 translate-y-2 pointer-events-none invisible"
        }`}
      >
        <div className="overflow-hidden rounded-xl bg-white p-2 shadow-xl dark:bg-zinc-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={social.qrImage}
            alt={`${social.name}二维码`}
            className="block h-[268px] w-full rounded-lg object-cover object-[center_38%]"
          />
          <p className="mt-1.5 whitespace-nowrap text-center text-[13px] leading-normal text-[#717171] dark:text-zinc-400">
            {social.qrLabel}
          </p>
        </div>
        <div
          className="absolute left-1/2 top-full -translate-x-1/2 -mt-px h-0 w-0 border-x-[8px] border-t-[8px] border-x-transparent border-t-white dark:border-t-zinc-800"
          aria-hidden
        />
      </div>
    </div>
  )
}

function SocialIcon({ social }: { social: SocialLink }) {
  const iconButtonClass =
    "w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 hover:scale-110 transition-all duration-200 border border-white/10 cursor-pointer"

  const iconContent =
    typeof social.icon === "string" ? (
      <span className="text-[18px]">{social.icon}</span>
    ) : (
      social.icon
    )

  if (social.type === "link") {
    return (
      <a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        className={iconButtonClass}
        aria-label={social.name}
        title={social.name}
      >
        {iconContent}
      </a>
    )
  }

  return (
    <QrPopover
      social={social}
      iconContent={iconContent}
      iconButtonClass={iconButtonClass}
    />
  )
}

const pageLinks = [
  { name: "首页", href: "#home" },
  { name: "工作技能", href: "#skills" },
  { name: "精选作品", href: "#portfolio" },
  { name: "工作经历", href: "#experience" },
  { name: "欢乐旅途", href: "#journey" },
]

function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  if (typeof window !== "undefined" && !mounted) {
    setMounted(true)
  }

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="w-10 h-10 rounded-full">
        <Sun className="w-5 h-5" />
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-10 h-10 rounded-full border-2 border-white/20 hover:bg-white/10 transition-colors"
      aria-label={isDark ? "切换到浅色模式" : "切换到深色模式"}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </Button>
  )
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setTimeout(() => setIsSubmitted(true), 800)
  }

  return (
    <footer id="footer" className="bg-[#0B0B0B] text-white scroll-mt-24">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#FDB927] border-[3px] border-black rounded-[32px] p-6 md:p-10 mb-12 md:mb-16 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]"
          >
            <div className="max-w-xl mx-auto text-center">
              <h3 className="text-[22px] md:text-[28px] font-bold text-[#0B0B0B] mb-3">
                偶尔写点 AI 思考和生活随笔
              </h3>
              <p className="text-[#393939] text-[15px] md:text-[16px] mb-6">
                欢迎订阅，大概每月一封，不会打扰。
              </p>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3.5 rounded-xl border-[3px] border-black text-[#0B0B0B] font-medium focus:outline-none focus:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-shadow"
                  />
                  <Button
                    type="submit"
                    className="bg-black text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] rounded-xl px-6 py-3.5 font-semibold border-2 border-black btn-press"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    订阅
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 text-[#0B0B0B] bg-white border-[3px] border-black rounded-xl px-6 py-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-bold">订阅成功！感谢关注</span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Footer Grid - 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mb-12">
            {/* Column 1 - Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-black">
                  <span className="text-[#0B0B0B] font-bold text-lg">A</span>
                </div>
                <span className="text-[20px] font-bold">Apologizer</span>
              </div>
              <p className="text-gray-400 text-[14px] md:text-[15px] leading-[24px] mb-6 max-w-xs">
                AI 从业者。在工作和旅途之间，保持对世界的好奇。
              </p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <SocialIcon key={social.name} social={social} />
                ))}
              </div>
            </div>

            {/* Column 2 - Navigation */}
            <div>
              <h4 className="text-[16px] font-bold mb-5">站点导航</h4>
              <ul className="space-y-3">
                {pageLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 text-[14px] hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-[13px] md:text-[14px]">
              © 2026 Apologizer · Made with ❤️
            </p>
            <div className="flex items-center gap-6 text-[13px] text-gray-500">
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">使用条款</a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
