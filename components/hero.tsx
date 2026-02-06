"use client"

import { motion } from "framer-motion"
import { ChevronRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import type { Dictionary } from "@/lib/i18n/es"

interface HeroProps {
  t: Dictionary
}

export function Hero({ t }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      {/* Full-bleed background image */}
      <Image
        src="/images/heroImage.png"
        alt={t.hero.heroImageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0a1a2f] via-[#0a1a2f]/70 to-[#0a1a2f]/30"
        aria-hidden="true"
      />

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
          <div className="max-w-2xl">
            {/* Company name as overline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#2dd4bf] sm:text-base"
            >
              {t.hero.overline}
            </motion.p>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {t.hero.title}{" "}
              <span className="text-[#2dd4bf]">{t.hero.titleHighlight}</span>{" "}
              {t.hero.titleEnd}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 max-w-lg text-pretty text-base leading-relaxed text-white/70 sm:text-lg"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <a href="#servicios">
                <Button
                  size="lg"
                  className="w-full bg-[#2dd4bf] text-[#0a1a2f] hover:bg-[#2dd4bf]/90 sm:w-auto"
                >
                  {t.hero.ctaServices}
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </a>
              <a href="#contacto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-white/20 bg-transparent text-white hover:bg-white/10 sm:w-auto"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {t.hero.ctaQuote}
                </Button>
              </a>
            </motion.div>

            {/* Quick stats bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 flex gap-8 border-t border-white/10 pt-8 sm:mt-16 sm:gap-12"
            >
              {t.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-[#2dd4bf] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-white/50 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8"
      >
        <a
          href="#quienes-somos"
          className="flex flex-col items-center gap-1"
          aria-label={t.hero.scrollLabel}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.8,
              ease: "easeInOut",
            }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 p-1"
          >
            <motion.div className="h-1.5 w-1.5 rounded-full bg-white/60" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
