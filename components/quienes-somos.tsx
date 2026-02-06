"use client"

import { MotionWrapper } from "@/components/motion-wrapper"
import { Layers, Cpu, Target } from "lucide-react"
import type { Dictionary } from "@/lib/i18n/es"

const icons = [Layers, Cpu, Target]

interface QuienesSomosProps {
  t: Dictionary
}

export function QuienesSomos({ t }: QuienesSomosProps) {
  return (
    <section id="quienes-somos" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <MotionWrapper>
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.quienesSomos.overline}
            </span>
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.quienesSomos.title}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {t.quienesSomos.description}
            </p>
          </MotionWrapper>

          {/* Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-4">
            {t.quienesSomos.propuestas.map((item, index) => {
              const Icon = icons[index] || Layers
              return (
                <MotionWrapper key={item.titulo} delay={index * 0.1} direction="left">
                  <div className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold text-card-foreground">
                        {item.titulo}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.descripcion}
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
