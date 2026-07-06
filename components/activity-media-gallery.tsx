"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Image as ImageIcon, Play, ArrowLeft, ArrowRight } from "lucide-react"

type Media = {
  type: "image" | "video"
  src: string
  caption: string
  partner: string
}

export default function ActivityMediaGallery({ media }: { media: Media[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const active = activeIndex !== null ? media[activeIndex] : null

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        {media.map((m, idx) => (
          <motion.button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className="group relative overflow-hidden rounded-2xl bg-slate-100 aspect-video flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            {m.type === "image" && (
              <img src={m.src} alt={m.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            )}
            {m.type === "video" && (
              <>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all" />
                <Play className="w-16 h-16 text-white fill-white opacity-80 group-hover:opacity-100 transition-opacity" />
              </>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white text-sm font-semibold line-clamp-2">{m.caption}</p>
              <p className="text-white/70 text-xs mt-1">{m.partner}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && active && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setActiveIndex(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full max-h-[90vh] flex flex-col">
              <button onClick={() => setActiveIndex(null)} className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl">✕</button>

              <div className="flex-1 bg-black rounded-lg overflow-hidden flex items-center justify-center">
                {active.type === "image" && <img src={active.src} alt={active.caption} className="max-w-full max-h-full object-contain" />}
                {active.type === "video" && (active.src.startsWith("http") || active.src.startsWith("//") ? (
                  <iframe width="100%" height="100%" src={active.src} title={active.caption} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full" />
                ) : (
                  <video controls src={active.src} className="w-full h-full max-h-[88vh] bg-black" />
                ))}
              </div>

              <div className="bg-black/95 text-white p-6 text-center">
                <p className="text-lg font-semibold mb-2">{active.caption}</p>
                <p className="text-sm text-gray-300">Photo/Video by: {active.partner}</p>
              </div>

              <button onClick={() => setActiveIndex((prev) => (prev! > 0 ? prev! - 1 : media.length - 1))} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full w-12 h-12 flex items-center justify-center transition-all"><ArrowLeft className="w-6 h-6" /></button>
              <button onClick={() => setActiveIndex((prev) => (prev! < media.length - 1 ? prev! + 1 : 0))} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full w-12 h-12 flex items-center justify-center transition-all"><ArrowRight className="w-6 h-6" /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
