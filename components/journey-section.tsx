"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const journeys = [
  {
    id: "jiuzhaigou",
    location: "九寨沟",
    period: "2020 年秋",
    photos: [
      "/images/journey/图1_1.jpg",
      "/images/journey/图1_2.jpg",
      "/images/journey/图1_3.jpg",
      "/images/journey/图1_4.jpg",
    ],
  },
  {
    id: "jinling",
    location: "金陵",
    period: "2022 年冬",
    photos: [
      "/images/journey/图2_1.jpg",
      "/images/journey/图2_2.jpg",
      "/images/journey/图2_3.jpg",
    ],
  },
  {
    id: "beijing",
    location: "北京",
    period: "2024 年秋",
    photos: [
      "/images/journey/图3_1.jpg",
      "/images/journey/图3_2.jpg",
      "/images/journey/图3_3.jpg",
      "/images/journey/图3_4.jpg",
    ],
  },
  {
    id: "huangshan",
    location: "黄山",
    period: "2025 年秋",
    photos: [
      "/images/journey/图4_1.jpg",
      "/images/journey/图4_2.jpg",
      "/images/journey/图4_3.jpg",
      "/images/journey/图4_4.jpg",
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const tripVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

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

function PhotoCard({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <div
      className={`group/photo relative overflow-hidden bg-white border-4 border-black rounded-[20px] md:rounded-[24px] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover group-hover/photo:scale-105 transition-transform duration-500"
        priority={priority}
      />
      <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/10 transition-colors duration-300" />
    </div>
  )
}

function JourneyTripGallery({
  trip,
  tripIndex,
}: {
  trip: (typeof journeys)[0]
  tripIndex: number
}) {
  const [expanded, setExpanded] = useState(false)
  const isTouch = useTouchDevice()
  const showExpanded = isTouch ? expanded : false
  const cover = trip.photos[0]

  const overlayVisible = showExpanded
    ? "grid"
    : "hidden md:group-hover/trip:grid"

  return (
    <motion.article
      variants={tripVariants}
      className="group/trip relative flex flex-col"
      onMouseLeave={() => isTouch && setExpanded(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="bg-[#FDB927] text-[#0B0B0B] border-2 border-black rounded-full px-3 py-1.5 text-[12px] md:text-[13px] font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          📍 {trip.location} · {trip.period}
        </span>
        <span className="text-[11px] text-[#717171] hidden md:block opacity-70 group-hover/trip:opacity-0 transition-opacity duration-200">
          悬停查看更多
        </span>
        {isTouch && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-[11px] font-semibold text-[#393939] underline md:hidden"
          >
            {expanded ? "收起" : "查看更多"}
          </button>
        )}
      </div>

      <div
        className="relative aspect-[4/3] w-full"
        onClick={() => isTouch && !expanded && setExpanded(true)}
        role={isTouch ? "button" : undefined}
      >
        {/* 默认：封面 */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            showExpanded ? "opacity-0 pointer-events-none" : "opacity-100 md:group-hover/trip:opacity-0"
          }`}
        >
          <PhotoCard
            src={cover}
            alt={`${trip.location} ${trip.period}`}
            className="h-full w-full cursor-pointer"
            priority={tripIndex === 0}
          />
        </div>

        {/* 悬停 / 点击：多图叠层 */}
        <div
          className={`absolute inset-0 z-10 grid gap-2 p-2 bg-white border-4 border-black rounded-[20px] md:rounded-[24px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-opacity duration-300 ${overlayVisible} ${
            trip.photos.length === 3 ? "grid-cols-2 grid-rows-2" : "grid-cols-2 grid-rows-2"
          } ${showExpanded ? "opacity-100" : "opacity-0 md:group-hover/trip:opacity-100"}`}
        >
          {trip.photos.length === 3 ? (
            <>
              <PhotoCard
                src={trip.photos[0]}
                alt={`${trip.location} 1`}
                className="row-span-2 min-h-0 h-full"
              />
              <PhotoCard
                src={trip.photos[1]}
                alt={`${trip.location} 2`}
                className="min-h-0 h-full"
              />
              <PhotoCard
                src={trip.photos[2]}
                alt={`${trip.location} 3`}
                className="min-h-0 h-full"
              />
            </>
          ) : (
            trip.photos.map((photo, i) => (
              <PhotoCard
                key={photo}
                src={photo}
                alt={`${trip.location} ${trip.period} ${i + 1}`}
                className="min-h-0 h-full"
              />
            ))
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function JourneySection() {
  return (
    <section id="journey" className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] md:text-[52px] md:leading-[60px] font-bold mb-4 md:mb-6 tracking-tight">
            在
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FDB927] text-[#0B0B0B] px-3 py-1 inline-block mx-2 rounded-sm"
            >
              数据之外
            </motion.span>
            ，我也在路上
          </h2>
          <p className="text-[#717171] text-[16px] md:text-[18px] leading-[28px] md:leading-[32px] max-w-xl mx-auto">
            这些年走过的城市、看过的风景、遇见的人。
            <br />
            旅行让我保持对世界的好奇。
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {journeys.map((trip, tripIndex) => (
            <JourneyTripGallery key={trip.id} trip={trip} tripIndex={tripIndex} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center text-[14px] text-[#717171] mt-8 md:mt-10"
        >
          期待下一个目的地，也许就是你的城市。
        </motion.p>
      </div>
    </section>
  )
}
