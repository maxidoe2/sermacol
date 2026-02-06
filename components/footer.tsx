"use client"

import Image from "next/image"
import { getNavLinks, type Locale } from "@/lib/i18n"
import type { Dictionary } from "@/lib/i18n/es"

interface FooterProps {
  locale: Locale
  t: Dictionary
}

export function Footer({ locale, t }: FooterProps) {
  const currentYear = new Date().getFullYear()
  const navLinks = getNavLinks(t)

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logoSermacolca.png"
                alt="SERMACOL C.A. Logo"
                width={486}
                height={586}
                className="h-14 w-auto brightness-0 invert"
              />
              <div>
                <p className="text-sm font-bold text-primary-foreground">
                  SERMACOL C.A.
                </p>
                <p className="text-[10px] tracking-wider text-primary-foreground/60">
                  {t.footer.legalName}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {t.footer.description}
            </p>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              {t.footer.navTitle}
            </h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact mini */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p>{t.footer.location}</p>
              <p>{t.footer.postalLabel}: 4019</p>
              <p>RIF: J-29573265-1</p>
              <a
                href="mailto:contacto@sermacol.com"
                className="block transition-colors hover:text-accent"
              >
                contacto@sermacol.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/50">
            {currentYear} SERMACOL C.A. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
