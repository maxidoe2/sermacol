"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Locale } from "@/lib/i18n"

const localeConfig: Record<Locale, { flag: string; label: string }> = {
  es: { flag: "/images/flag-es.svg", label: "ES" },
  en: { flag: "/images/flag-en.svg", label: "EN" },
}

interface LanguageSwitcherProps {
  locale: Locale
  variant?: "desktop" | "mobile"
  scrolled?: boolean
}

export function LanguageSwitcher({
  locale,
  variant = "desktop",
  scrolled = false,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const otherLocale: Locale = locale === "es" ? "en" : "es"

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function switchLocale(newLocale: Locale) {
    // Set cookie
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=${60 * 60 * 24 * 365}`
    // Get the current hash to preserve section anchor
    const hash = window.location.hash
    router.push(`/${newLocale}${hash}`)
    setOpen(false)
  }

  if (variant === "mobile") {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-border bg-muted p-1">
        {(["es", "en"] as Locale[]).map((loc) => (
          <button
            key={loc}
            type="button"
            onClick={() => switchLocale(loc)}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all",
              locale === loc
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FlagIcon locale={loc} className="h-4 w-5 rounded-sm" />
            {localeConfig[loc].label}
          </button>
        ))}
      </div>
    )
  }

  // Desktop dropdown
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-all",
          scrolled
            ? "border-border bg-card text-foreground hover:bg-muted"
            : "border-white/20 bg-white/10 text-white hover:bg-white/20",
          open && (scrolled ? "bg-muted" : "bg-white/20")
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        <FlagIcon locale={locale} className="h-3.5 w-5 rounded-sm" />
        <span>{localeConfig[locale].label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-border bg-card shadow-lg"
            role="listbox"
          >
            <button
              type="button"
              onClick={() => switchLocale(otherLocale)}
              className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
              role="option"
              aria-selected={false}
            >
              <FlagIcon locale={otherLocale} className="h-4 w-5 rounded-sm" />
              {localeConfig[otherLocale].label}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FlagIcon({
  locale,
  className,
}: {
  locale: Locale
  className?: string
}) {
  if (locale === "es") {
    return (
      <svg viewBox="0 0 640 480" className={className} aria-hidden="true">
        <rect width="640" height="480" fill="#c60b1e" />
        <rect width="640" height="240" y="120" fill="#ffc400" />
      </svg>
    )
  }
  // US flag simplified
  return (
    <svg viewBox="0 0 640 480" className={className} aria-hidden="true">
      <rect width="640" height="480" fill="#fff" />
      <g fill="#b22234">
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} width="640" height={480 / 13} y={i * (480 / 13)} />
        ))}
      </g>
      <rect width="256" height="258" fill="#3c3b6e" />
    </svg>
  )
}
