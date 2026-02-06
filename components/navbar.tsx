"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { getNavLinks, type Locale } from "@/lib/i18n"
import type { Dictionary } from "@/lib/i18n/es"
import { LanguageSwitcher } from "@/components/language-switcher"

interface NavbarProps {
  locale: Locale
  t: Dictionary
}

export function Navbar({ locale, t }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navLinks = getNavLinks(t)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <a
          href={`/${locale}#`}
          className="flex items-center gap-2.5"
          aria-label="SERMACOL C.A. - Inicio"
        >
          <Image
            src="/images/logoSermacolca.png"
            alt="SERMACOL C.A. Logo"
            width={486}
            height={586}
            className="h-11 w-auto sm:h-12"
            priority
          />
          <div className="hidden flex-col sm:flex">
            <span
              className={cn(
                "text-sm font-bold leading-tight tracking-tight transition-colors",
                scrolled ? "text-foreground" : "text-foreground"
              )}
            >
              SERMACOL C.A.
            </span>
            <span
              className={cn(
                "text-[10px] font-medium tracking-wider transition-colors",
                scrolled
                  ? "text-muted-foreground"
                  : "text-muted-foreground"
              )}
            >
              {t.nav.subtitleNavbar}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent",
                scrolled ? "text-foreground" : "text-foreground"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Language Switcher */}
        <div className="hidden lg:block">
          <LanguageSwitcher locale={locale} variant="desktop" scrolled={scrolled} />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md p-2 text-foreground lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-md px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {/* Mobile Language Switcher */}
            <div className="mt-3 border-t border-border pt-3">
              <LanguageSwitcher locale={locale} variant="mobile" />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
