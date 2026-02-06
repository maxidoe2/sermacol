import es, { type Dictionary } from "./es"
import en from "./en"

export type Locale = "es" | "en"

export const locales: Locale[] = ["es", "en"]
export const defaultLocale: Locale = "en"

const dictionaries: Record<Locale, Dictionary> = { es, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en
}

export function getNavLinks(t: Dictionary) {
  return [
    { label: t.nav.quienesSomos, href: "#quienes-somos" },
    { label: t.nav.vision, href: "#vision-mision" },
    { label: t.nav.mision, href: "#vision-mision" },
    { label: t.nav.equipo, href: "#equipo" },
    { label: t.nav.servicios, href: "#servicios" },
    { label: t.nav.equipos, href: "#equipos" },
    { label: t.nav.proyectos, href: "#proyectos" },
    { label: t.nav.galeria, href: "#galeria" },
    { label: t.nav.contacto, href: "#contacto" },
  ]
}
