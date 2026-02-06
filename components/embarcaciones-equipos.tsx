"use client"

import { MotionWrapper } from "@/components/motion-wrapper"
import { Ship, Camera, Cpu, Navigation, CheckCircle2 } from "lucide-react"
import type { Dictionary } from "@/lib/i18n/es"

const highlightIcons = [Ship, Cpu, Camera, Navigation]

interface EmbarcacionesEquiposProps {
  t: Dictionary
}

export function EmbarcacionesEquipos({ t }: EmbarcacionesEquiposProps) {
  return (
    <section id="equipos" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.embarcaciones.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.embarcaciones.title}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t.embarcaciones.description}
            </p>
          </div>
        </MotionWrapper>

        {/* Highlight cards */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.embarcaciones.highlights.map((item, index) => {
            const Icon = highlightIcons[index] || Ship
            return (
              <MotionWrapper key={item.titulo} delay={index * 0.08}>
                <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-card-foreground">
                    {item.titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.descripcion}
                  </p>
                </div>
              </MotionWrapper>
            )
          })}
        </div>

        {/* Full list */}
        <MotionWrapper delay={0.2}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:p-8">
            <h3 className="mb-6 text-lg font-semibold text-card-foreground">
              {t.embarcaciones.fullListTitle}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.embarcaciones.items.map((equipo) => (
                <div
                  key={equipo}
                  className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm text-card-foreground">{equipo}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
