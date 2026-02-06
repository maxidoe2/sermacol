"use client"

import { useState, useCallback } from "react"
import { MotionWrapper } from "@/components/motion-wrapper"
import { CONTACTO_INFO } from "@/lib/data"
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Copy,
  Check,
  Send,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/i18n/es"

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [text])

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-2 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-accent"
      aria-label={`${label}: ${text}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-accent" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  )
}

interface ContactoProps {
  t: Dictionary
}

export function Contacto({ t }: ContactoProps) {
  return (
    <section id="contacto" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.contacto.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.contacto.title}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t.contacto.description}
            </p>
          </div>
        </MotionWrapper>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Company Info */}
          <MotionWrapper delay={0.1}>
            <div className="flex flex-col gap-4">
              {/* Razon Social */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">
                    {t.contacto.datosTitle}
                  </h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-muted-foreground">{t.contacto.razonSocialLabel}: </span>
                      <span className="font-medium text-card-foreground">
                        {CONTACTO_INFO.razonSocial}
                      </span>
                    </div>
                    <CopyButton text={CONTACTO_INFO.razonSocial} label={t.contacto.copyLabel} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-muted-foreground">{t.contacto.rifLabel}: </span>
                      <span className="font-medium text-card-foreground">
                        {CONTACTO_INFO.rif}
                      </span>
                    </div>
                    <CopyButton text={CONTACTO_INFO.rif} label={t.contacto.copyLabel} />
                  </div>
                </div>
              </div>

              {/* Direccion */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">
                    {t.contacto.direccionTitle}
                  </h3>
                </div>
                <div className="flex items-start justify-between text-sm">
                  <div>
                    <p className="text-card-foreground">{CONTACTO_INFO.direccion}</p>
                    <p className="mt-1 text-muted-foreground">
                      {t.contacto.zonaPostalLabel}: {CONTACTO_INFO.zonaPostal}
                    </p>
                  </div>
                  <CopyButton text={CONTACTO_INFO.direccion} label={t.contacto.copyLabel} />
                </div>
              </div>

              {/* Telefonos */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Phone className="h-4 w-4" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">
                    {t.contacto.telefonosTitle}
                  </h3>
                </div>
                <div className="space-y-3 text-sm">
                  {CONTACTO_INFO.telefonos.map((contacto) => (
                    <div key={contacto.nombre}>
                      <p className="mb-1 font-medium text-card-foreground">
                        {contacto.nombre}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        {contacto.numeros.map((num) => (
                          <div key={num} className="flex items-center">
                            <span className="text-muted-foreground">{num}</span>
                            <CopyButton text={num} label={t.contacto.copyLabel} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emails */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Mail className="h-4 w-4" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">
                    {t.contacto.emailsTitle}
                  </h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    {t.contacto.emailsBadge}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  {CONTACTO_INFO.emails.map((email) => (
                    <div key={email} className="flex items-center justify-between">
                      <span className="text-card-foreground">{email}</span>
                      <CopyButton text={email} label={t.contacto.copyLabel} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Contact Form */}
          <MotionWrapper delay={0.2} direction="left">
            <form
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm lg:p-8"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                {t.contacto.formTitle}
              </h3>

              <div className="flex flex-1 flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="mb-1.5 block text-sm font-medium text-card-foreground"
                    >
                      {t.contacto.formNombre}
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      placeholder={t.contacto.formNombrePlaceholder}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="empresa"
                      className="mb-1.5 block text-sm font-medium text-card-foreground"
                    >
                      {t.contacto.formEmpresa}
                    </label>
                    <input
                      id="empresa"
                      type="text"
                      placeholder={t.contacto.formEmpresaPlaceholder}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-card-foreground"
                    >
                      {t.contacto.formEmail}
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder={t.contacto.formEmailPlaceholder}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="telefono"
                      className="mb-1.5 block text-sm font-medium text-card-foreground"
                    >
                      {t.contacto.formTelefono}
                    </label>
                    <input
                      id="telefono"
                      type="tel"
                      placeholder={t.contacto.formTelefonoPlaceholder}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="mensaje"
                    className="mb-1.5 block text-sm font-medium text-card-foreground"
                  >
                    {t.contacto.formMensaje}
                  </label>
                  <textarea
                    id="mensaje"
                    rows={5}
                    placeholder={t.contacto.formMensajePlaceholder}
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {t.contacto.formSubmit}
                </Button>
              </div>
            </form>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
