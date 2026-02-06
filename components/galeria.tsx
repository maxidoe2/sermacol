"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { MotionWrapper } from "@/components/motion-wrapper"
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import type { Dictionary } from "@/lib/i18n/es"

interface GaleriaProps {
  t: Dictionary
}

export function Galeria({ t }: GaleriaProps) {
  const items = t.galeria.items
  const categorias = t.galeria.categorias

  const [activeTab, setActiveTab] = useState<string>("Todos")
  const [lightboxItem, setLightboxItem] = useState<(typeof items)[number] | null>(null)

  const filtered = useMemo(() => {
    if (activeTab === "Todos") return items
    return items.filter((item) => item.tag === activeTab)
  }, [activeTab, items])

  const currentIndex = lightboxItem
    ? filtered.findIndex((i) => i.id === lightboxItem.id)
    : -1

  const goNext = useCallback(() => {
    if (currentIndex < filtered.length - 1) {
      setLightboxItem(filtered[currentIndex + 1])
    }
  }, [currentIndex, filtered])

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setLightboxItem(filtered[currentIndex - 1])
    }
  }, [currentIndex, filtered])

  useEffect(() => {
    if (!lightboxItem) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null)
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [lightboxItem, goNext, goPrev])

  return (
    <section id="galeria" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.galeria.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.galeria.title}
            </h2>
          </div>
        </MotionWrapper>

        {/* Tabs */}
        <MotionWrapper delay={0.1}>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("Todos")}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                activeTab === "Todos"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent"
              )}
            >
              {t.galeria.all}
            </button>
            {categorias.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  activeTab === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </MotionWrapper>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <button
                  type="button"
                  className="group w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${t.galeria.viewLabel} ${item.caption}`}
                >
                  <div className="relative aspect-[4/3] bg-muted">
                    <div className="flex h-full w-full items-center justify-center">
                      <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                    <div className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/10" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3">
                    <p className="text-left text-xs font-medium leading-snug text-card-foreground">
                      {item.caption}
                    </p>
                    <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                      {item.tag}
                    </span>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t.galeria.lightboxLabel}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-foreground/60 p-2 text-primary-foreground transition-colors hover:bg-foreground/80"
                aria-label={t.galeria.close}
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image placeholder */}
              <div className="relative aspect-video bg-muted">
                <div className="flex h-full w-full items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-muted-foreground/30" />
                </div>
              </div>

              {/* Caption and navigation */}
              <div className="flex items-center justify-between border-t border-border p-4">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIndex <= 0}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted disabled:opacity-30"
                  aria-label={t.galeria.prev}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="text-center">
                  <p className="text-sm font-medium text-card-foreground">
                    {lightboxItem.caption}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                    {lightboxItem.tag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentIndex >= filtered.length - 1}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted disabled:opacity-30"
                  aria-label={t.galeria.next}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
