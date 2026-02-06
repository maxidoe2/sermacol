import { getDictionary, type Locale } from "@/lib/i18n"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { QuienesSomos } from "@/components/quienes-somos"
import { VisionMision } from "@/components/vision-mision"
import { EquipoTrabajo } from "@/components/equipo-trabajo"
import { Servicios } from "@/components/servicios"
import { EmbarcacionesEquipos } from "@/components/embarcaciones-equipos"
import { Proyectos } from "@/components/proyectos"
import { Galeria } from "@/components/galeria"
import { Contacto } from "@/components/contacto"
import { Footer } from "@/components/footer"

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = getDictionary(locale as Locale)

  return (
    <>
      <Navbar locale={locale as Locale} t={t} />
      <main>
        <Hero t={t} />
        <QuienesSomos t={t} />
        <VisionMision t={t} />
        <EquipoTrabajo t={t} />
        <Servicios t={t} />
        <EmbarcacionesEquipos t={t} />
        <Proyectos t={t} />
        <Galeria t={t} />
        <Contacto t={t} />
      </main>
      <Footer locale={locale as Locale} t={t} />
    </>
  )
}
