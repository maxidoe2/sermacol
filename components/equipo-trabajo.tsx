"use client"

import React from "react"
import { MotionWrapper } from "@/components/motion-wrapper"
import {
  Anchor,
  Wrench,
  Shield,
  Building2,
  Landmark,
  Waves,
  Bot,
  ScanSearch,
} from "lucide-react"
import type { Dictionary } from "@/lib/i18n/es"

const iconList = [Anchor, Wrench, Shield, Building2, Landmark, Waves, Bot, ScanSearch]

interface EquipoTrabajoProps {
  t: Dictionary
}

export function EquipoTrabajo({ t }: EquipoTrabajoProps) {
  return (
    <section id="equipo" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.equipo.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.equipo.title}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t.equipo.description}
            </p>
          </div>
        </MotionWrapper>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.equipo.especialidades.map((titulo, index) => {
            const Icon = iconList[index] || Anchor
            return (
              <MotionWrapper key={titulo} delay={index * 0.05}>
                <div className="group flex h-full flex-col items-center gap-4 rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-card-foreground">
                    {titulo}
                  </h3>
                </div>
              </MotionWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
