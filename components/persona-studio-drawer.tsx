"use client"

import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const SCENE_OPTIONS = ["日常生活", "职场", "校园", "人际关系", "两性"] as const

type ResultItem = Record<string, unknown>

interface PersonaStudioDrawerProps {
  open: boolean
  onClose: () => void
}

function parseAnswer(answer: string): ResultItem[] {
  let text = answer.trim()

  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (codeBlockMatch) {
    text = codeBlockMatch[1].trim()
  }

  const parsed: unknown = JSON.parse(text)

  if (Array.isArray(parsed)) {
    return parsed.map((item) =>
      typeof item === "object" && item !== null ? (item as ResultItem) : { content: item },
    )
  }

  if (typeof parsed === "object" && parsed !== null) {
    const obj = parsed as Record<string, unknown>
    if (Array.isArray(obj.data)) return obj.data as ResultItem[]
    if (Array.isArray(obj.items)) return obj.items as ResultItem[]
    return [obj]
  }

  return [{ content: parsed }]
}

function formatFieldLabel(key: string): string {
  const labels: Record<string, string> = {
    question: "问题",
    answer: "回答",
    q: "问题",
    a: "回答",
    role: "角色",
    scene: "场景",
  }
  return labels[key] ?? key
}

export function PersonaStudioDrawer({ open, onClose }: PersonaStudioDrawerProps) {
  const [role, setRole] = useState("")
  const [number, setNumber] = useState(5)
  const [scene, setScene] = useState<string>(SCENE_OPTIONS[0])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<ResultItem[]>([])

  const resetForm = useCallback(() => {
    setError(null)
    setResults([])
  }, [])

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose()
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, handleClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading || !role.trim()) return

    setLoading(true)
    setError(null)
    setResults([])

    try {
      const res = await fetch("/api/persona-studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: role.trim(), number, scene }),
      })

      if (!res.ok) {
        throw new Error("Generation failed")
      }

      const data = await res.json()
      const answer = data?.answer

      if (!answer || typeof answer !== "string") {
        throw new Error("Generation failed")
      }

      setResults(parseAnswer(answer))
    } catch {
      setError("生成失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div key="persona-studio-drawer" className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={handleClose}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="persona-studio-drawer-title"
            className={cn(
              "absolute top-0 right-0 h-full bg-white border-l-[3px] border-black flex flex-col",
              "w-full md:w-[480px] lg:w-[520px]",
            )}
          >
        <div className="flex items-center justify-between px-5 py-4 md:px-6 border-b-[3px] border-black shrink-0">
          <div>
            <h2
              id="persona-studio-drawer-title"
              className="text-[20px] md:text-[22px] font-bold text-[#0B0B0B]"
            >
              角色工坊
            </h2>
            <p className="text-[13px] text-[#717171] font-medium mt-0.5">在线体验 · 批量生成问答数据</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-10 h-10 flex items-center justify-center rounded-xl border-[3px] border-black hover:bg-gray-50 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 md:px-6 md:py-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="persona-role" className="text-[14px] font-semibold text-[#0B0B0B]">
                角色名称
              </label>
              <Input
                id="persona-role"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value)
                  resetForm()
                }}
                placeholder="例如：林黛玉、鲁智深、刘备、曹操"
                className="h-11 border-[3px] border-black rounded-xl text-[15px] px-4 focus-visible:ring-0 focus-visible:border-black"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="persona-number" className="text-[14px] font-semibold text-[#0B0B0B]">
                生成数量
              </label>
              <Input
                id="persona-number"
                type="number"
                min={1}
                max={50}
                value={number}
                onChange={(e) => {
                  setNumber(Number(e.target.value))
                  resetForm()
                }}
                className="h-11 border-[3px] border-black rounded-xl text-[15px] px-4 focus-visible:ring-0 focus-visible:border-black"
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="persona-scene" className="text-[14px] font-semibold text-[#0B0B0B]">
                对话场景
              </label>
              <select
                id="persona-scene"
                value={scene}
                onChange={(e) => {
                  setScene(e.target.value)
                  resetForm()
                }}
                disabled={loading}
                className="w-full h-11 border-[3px] border-black rounded-xl text-[15px] px-4 bg-white outline-none focus:border-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {SCENE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              disabled={loading || !role.trim()}
              className="w-full bg-black text-white hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-xl py-4 text-[15px] font-semibold h-auto btn-press transition-all duration-200 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  生成中...
                </>
              ) : (
                "生成"
              )}
            </Button>
          </form>

          {error && (
            <p className="mt-5 text-[14px] font-semibold text-[#e7000b] bg-red-50 border-[3px] border-[#e7000b] rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          {results.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="text-[16px] font-bold text-[#0B0B0B]">
                生成结果
                <span className="ml-2 text-[13px] font-semibold text-[#717171]">共 {results.length} 条</span>
              </h3>
              {results.map((item, index) => (
                <div
                  key={index}
                  className="border-[3px] border-black rounded-xl p-4 md:p-5 bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
                >
                  <span className="inline-block bg-[#6366F1] text-white text-[12px] font-bold px-2.5 py-1 rounded-full mb-3">
                    #{index + 1}
                  </span>
                  <div className="space-y-2.5">
                    {Object.entries(item).map(([key, value]) => (
                      <div key={key} className="text-[14px] leading-[22px]">
                        <span className="font-semibold text-[#0B0B0B]">{formatFieldLabel(key)}：</span>
                        <span className="text-[#393939] font-medium whitespace-pre-wrap">
                          {typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
