"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "#home", label: "首页" },
  { href: "#skills", label: "工作技能" },
  { href: "#portfolio", label: "精选作品" },
  { href: "#experience", label: "工作经历" },
  { href: "#journey", label: "欢乐旅途" },
]

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-40"
      >
        <div className="container mx-auto px-4 pt-6 md:pt-8">
          <nav
            className="flex items-center justify-between bg-white border-4 border-black rounded-xl px-4 md:px-6 py-3 max-w-5xl mx-auto shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            {/* Logo */}
            <a
              href="#home"
              className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
              aria-label="返回首页"
            >
              <span className="text-white font-bold text-sm">A</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[15px] font-bold text-[#0B0B0B] hover:text-[#FF6B7A] transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF6B7A] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden p-1 hover:bg-transparent"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="打开菜单"
            >
              <Menu className="w-6 h-6" strokeWidth={2.5} />
            </Button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] bg-white border-l-4 border-black shadow-[-8px_0_0_0_rgba(0,0,0,1)]"
            >
              <div className="p-6">
                <div className="flex justify-end mb-8">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="关闭菜单"
                  >
                    <X className="w-6 h-6" strokeWidth={2.5} />
                  </Button>
                </div>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-[18px] font-bold text-[#0B0B0B] hover:text-[#FF6B7A] transition-colors py-2 border-b-2 border-gray-100"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
