"use client"

import { MotionWrapper } from "@/components/motion-wrapper"
import { cn } from "@/lib/utils"
import type { Dictionary } from "@/lib/i18n/es"

const badgeColors: Record<string, string> = {
  Venezuela: "bg-primary/10 text-primary",
  Colombia: "bg-accent/10 text-accent",
  Proyecto: "bg-muted text-muted-foreground",
  Project: "bg-muted text-muted-foreground",
}

interface ProyectosProps {
  t: Dictionary
}

export function Proyectos({ t }: ProyectosProps) {
  return (
    <section id="proyectos" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <MotionWrapper>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              {t.proyectos.overline}
            </span>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.proyectos.title}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t.proyectos.description}
            </p>
          </div>
        </MotionWrapper>

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" aria-hidden="true" />

          <div className="flex flex-col gap-8">
            {t.proyectos.items.map((proyecto, index) => {
              const isLeft = index % 2 === 0
              return (
                <MotionWrapper
                  key={proyecto.titulo}
                  delay={index * 0.06}
                  direction={isLeft ? "right" : "left"}
                >
                  <div
                    className={cn(
                      "relative flex items-start gap-6",
                      "md:gap-0",
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    )}
                  >
                    {/* Dot */}
                    <div className="absolute left-4 top-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-card md:left-1/2" aria-hidden="true" />

                    {/* Spacer for mobile */}
                    <div className="w-8 shrink-0 md:hidden" />

                    {/* Card */}
                    <div
                      className={cn(
                        "flex-1",
                        isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"
                      )}
                    >
                      <div className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:border-accent/30 hover:shadow-md">
                        <div
                          className={cn(
                            "mb-2 flex items-center gap-2",
                            isLeft ? "md:justify-end" : "md:justify-start"
                          )}
                        >
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-xs font-medium",
                              badgeColors[proyecto.badge] || badgeColors.Proyecto
                            )}
                          >
                            {proyecto.badge}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <p className="text-sm font-medium leading-snug text-card-foreground">
                          {proyecto.titulo}
                        </p>
                      </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden flex-1 md:block" />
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
