"use client"

import { MotionWrapper } from "@/components/motion-wrapper"
import { Eye, Compass } from "lucide-react"
import type { Dictionary } from "@/lib/i18n/es"

interface VisionMisionProps {
  t: Dictionary
}

export function VisionMision({ t }: VisionMisionProps) {
  return (
    <section id="vision-mision" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.visionMision.overline}
            </span>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.visionMision.title}
            </h2>
          </div>
        </MotionWrapper>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Vision */}
          <MotionWrapper delay={0.1}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-lg lg:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-card-foreground">
                {t.visionMision.visionTitle}
              </h3>
              <p className="flex-1 text-lg leading-relaxed text-muted-foreground">
                {t.visionMision.visionText}
              </p>
              <div className="mt-6 h-1 w-16 rounded-full bg-accent transition-all duration-300 group-hover:w-full" />
            </div>
          </MotionWrapper>

          {/* Mision */}
          <MotionWrapper delay={0.2}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-lg lg:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Compass className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-card-foreground">
                {t.visionMision.misionTitle}
              </h3>
              <p className="flex-1 text-lg leading-relaxed text-muted-foreground">
                {t.visionMision.misionText}
              </p>
              <div className="mt-6 h-1 w-16 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
