"use client"

import { useState, useMemo } from "react"
import { MotionWrapper } from "@/components/motion-wrapper"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import type { Dictionary } from "@/lib/i18n/es"

// The category keys always match the Spanish keys used in data
const CATEGORY_KEYS = [
  "Ingenieria",
  "Geofisica",
  "Inspeccion",
  "Construccion",
  "Logistica",
  "Gestion",
] as const

type CategoryKey = (typeof CATEGORY_KEYS)[number]

interface ServiciosProps {
  t: Dictionary
}

export function Servicios({ t }: ServiciosProps) {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<CategoryKey | "Todos">("Todos")

  const filteredServicios = useMemo(() => {
    return t.servicios.items.filter((s) => {
      const matchSearch =
        search === "" ||
        s.titulo.toLowerCase().includes(search.toLowerCase()) ||
        s.descripcion.toLowerCase().includes(search.toLowerCase())
      const matchCategory =
        activeCategory === "Todos" || s.categoria === activeCategory
      return matchSearch && matchCategory
    })
  }, [search, activeCategory, t.servicios.items])

  return (
    <section id="servicios" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.servicios.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.servicios.title}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t.servicios.description}
            </p>
          </div>
        </MotionWrapper>

        {/* Search & Filters */}
        <MotionWrapper delay={0.1}>
          <div className="mb-8 flex flex-col gap-4">
            {/* Search input */}
            <div className="relative mx-auto w-full max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder={t.servicios.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                aria-label={t.servicios.searchLabel}
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("Todos")}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  activeCategory === "Todos"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent"
                )}
              >
                {t.servicios.all}
              </button>
              {CATEGORY_KEYS.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent"
                  )}
                >
                  {t.servicios.categorias[cat]}
                </button>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Services Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredServicios.map((servicio) => (
              <motion.div
                key={servicio.titulo}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {t.servicios.categorias[servicio.categoria as CategoryKey]}
                    </span>
                  </div>
                  <h3 className="mb-2 text-sm font-semibold leading-snug text-card-foreground">
                    {servicio.titulo}
                  </h3>
                  <p className="mt-auto text-xs leading-relaxed text-muted-foreground">
                    {servicio.descripcion}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredServicios.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">
              {t.servicios.noResults}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
