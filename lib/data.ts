export const NAV_LINKS = [
  { label: "Quienes Somos", href: "#quienes-somos" },
  { label: "Vision", href: "#vision-mision" },
  { label: "Mision", href: "#vision-mision" },
  { label: "Equipo", href: "#equipo" },
  { label: "Servicios", href: "#servicios" },
  { label: "Equipos", href: "#equipos" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
]

export type ServicioCategory =
  | "Ingenieria"
  | "Geofisica"
  | "Inspeccion"
  | "Construccion"
  | "Logistica"
  | "Gestion"

export interface Servicio {
  titulo: string
  descripcion: string
  categoria: ServicioCategory
}

export const SERVICIOS: Servicio[] = [
  {
    titulo: "Ingenieria conceptual (FEED) de proyectos costa afuera",
    descripcion:
      "Desarrollo de ingenieria conceptual y basica para proyectos offshore.",
    categoria: "Ingenieria",
  },
  {
    titulo: "Estudios de rutas de cables y tuberias submarinas",
    descripcion:
      "Analisis y planificacion de rutas optimas para tendido submarino.",
    categoria: "Ingenieria",
  },
  {
    titulo: "Soluciones integrales a problemas en costa afuera",
    descripcion:
      "Resolucion integral de problematicas en operaciones offshore.",
    categoria: "Ingenieria",
  },
  {
    titulo:
      "Geofisica: batimetrias con ecosonda, sonar de barrido lateral, perfiladores de fondo, posicionamiento offshore con DGPS",
    descripcion:
      "Levantamientos geofisicos completos para proyectos submarinos.",
    categoria: "Geofisica",
  },
  {
    titulo:
      "Inspeccion en terminales portuarios de estructuras y pilotes",
    descripcion:
      "Evaluacion del estado de estructuras portuarias y pilotes.",
    categoria: "Inspeccion",
  },
  {
    titulo:
      "Mantenimiento preventivo y reparacion en pilotes submarinos",
    descripcion:
      "Servicios de mantenimiento y reparacion de pilotes bajo agua.",
    categoria: "Construccion",
  },
  {
    titulo: "Dragados de muelles y terminales",
    descripcion:
      "Operaciones de dragado para mantener profundidades operativas.",
    categoria: "Construccion",
  },
  {
    titulo:
      "Inspeccion en terminales costa afuera tipo monoboyas - SBM - CALM",
    descripcion:
      "Inspeccion especializada de sistemas de amarre y carga offshore.",
    categoria: "Inspeccion",
  },
  {
    titulo: "Tendido de cables submarinos",
    descripcion:
      "Instalacion de cables de energia y comunicaciones submarinos.",
    categoria: "Construccion",
  },
  {
    titulo: "Tendido de tuberias flexibles y rigidas",
    descripcion:
      "Instalacion de tuberias submarinas de diversos diametros.",
    categoria: "Construccion",
  },
  {
    titulo:
      "Buceo industrial con equipo no autonomo desde embarcacion de buceo",
    descripcion:
      "Operaciones de buceo profesional con suministro de superficie.",
    categoria: "Logistica",
  },
  {
    titulo: "Desguace de embarcaciones y estructuras",
    descripcion:
      "Desmantelamiento controlado de estructuras maritimas.",
    categoria: "Construccion",
  },
  {
    titulo:
      "Inspecciones submarinas con NDT - ultrasonido y particulas magneticas",
    descripcion:
      "Ensayos no destructivos submarinos para evaluar integridad.",
    categoria: "Inspeccion",
  },
  {
    titulo:
      "Transporte de personal en embarcaciones tipo costa afuera",
    descripcion:
      "Traslado seguro de personal a instalaciones offshore.",
    categoria: "Logistica",
  },
  {
    titulo: "Gerencia y auditorias de proyectos costa fuera",
    descripcion:
      "Gestion integral y supervision de proyectos offshore.",
    categoria: "Gestion",
  },
  {
    titulo:
      "Suministro de asesores especializados en: construccion submarina, PLEM, monoboyas SBM-CALM, tendido de cables y tuberias, instalacion de plataformas costa afuera, tie-ins",
    descripcion:
      "Personal altamente calificado para proyectos especializados.",
    categoria: "Gestion",
  },
  {
    titulo: "Inspecciones con robotica submarina - ROV",
    descripcion:
      "Inspecciones remotas con vehiculos operados remotamente.",
    categoria: "Inspeccion",
  },
]

export const EQUIPO_ESPECIALIDADES = [
  {
    titulo: "Operaciones marinas costa afuera",
    icono: "Anchor",
  },
  {
    titulo: "Ingenieria y construccion submarina",
    icono: "Wrench",
  },
  {
    titulo: "Corrosion e integridad mecanica",
    icono: "Shield",
  },
  {
    titulo: "Analisis de estructuras portuarias",
    icono: "Building2",
  },
  {
    titulo: "Estructuras civiles",
    icono: "Landmark",
  },
  {
    titulo: "Buceo industrial",
    icono: "Waves",
  },
  {
    titulo: "Operaciones e inspecciones con ROV",
    icono: "Bot",
  },
  {
    titulo: "Inspecciones submarinas con NDT-UT/MP",
    icono: "ScanSearch",
  },
]

export const EMBARCACIONES_EQUIPOS = [
  "Lanchas para operaciones de buceo no autonomo",
  "Lanchas para transporte de personal costa afuera",
  "Gruas de apoyo",
  "Equipo ROV para inspecciones submarinas remotas hasta 150 mts",
  "Equipos de video submarino HD-alta resolucion",
  "Equipo de ultrasonido de espesores submarino",
  "Equipo de inspeccion por particulas magneticas submarinas",
  "Sistema de posicionamiento submarino USBL tiempo real",
  "Sistema de posicionamiento satelital tipo DGPS-Omnistar",
  "Equipo de geofisica de batimetria con ecosonda",
  "Equipo de geofisica con sonar de barrido lateral",
  "Equipo de geofisica terrestre con estaciones totales",
  "Equipo de corte ultratermico y desguace submarinos",
]

export const PROYECTOS = [
  {
    titulo:
      'Buceo en tendido de linea 26" x 25 km Proyecto SUFAZ Paraguana',
    badge: "Venezuela",
  },
  {
    titulo:
      'Buceo en tendido de linea 24" x 25 km Proyecto Poliducto Paraguana',
    badge: "Venezuela",
  },
  {
    titulo:
      "Inspeccion de estructura y pilotes en muelle 2 y 3 Puerto Cabello",
    badge: "Venezuela",
  },
  {
    titulo: "Reparacion de pilotes en muelle Vopak en Puerto Cabello",
    badge: "Venezuela",
  },
  {
    titulo:
      'Instalacion de monoboya diam 42" TLU-2 OCENSA - Colombia',
    badge: "Colombia",
  },
  {
    titulo:
      'Instalacion de monoboya diam 24" La Valeria - Santa Marta, Colombia',
    badge: "Colombia",
  },
  {
    titulo:
      "Inspeccion submarina en tuberias de mas de 300 km diferentes diametros",
    badge: "Proyecto",
  },
  {
    titulo:
      'Reparaciones con grapas tipo PLIDCO en lineas submarinas 4" - 24"',
    badge: "Proyecto",
  },
  {
    titulo:
      'Reparaciones submarinas con sistema "cintas Synthoglass" de fraguado submarino',
    badge: "Proyecto",
  },
  {
    titulo:
      "Ingenieria conceptual de estudio de ruta de 05 tuberias submarinas del terminal Bajo Grande",
    badge: "Venezuela",
  },
  {
    titulo:
      "Geofisica con batimetria y sonar de barrido lateral en Bajo Grande",
    badge: "Venezuela",
  },
  {
    titulo:
      'Estudio de pre-dragado de aproximacion costera tendido tuberia de 16"',
    badge: "Proyecto",
  },
]

export type GaleriaCategoria =
  | "Desmantelamiento"
  | "Instalacion tuberia flexible"
  | 'Monoboya 42"'
  | "Buzos / Inspeccion pilotes"

export interface GaleriaItem {
  id: number
  caption: string
  tag: GaleriaCategoria
}

export const GALERIA_ITEMS: GaleriaItem[] = [
  // Desmantelamiento: 4 items
  { id: 1, caption: 'Tuberia 12" recubierta con concreto - Vista 1', tag: "Desmantelamiento" },
  { id: 2, caption: 'Tuberia 12" recubierta con concreto - Vista 2', tag: "Desmantelamiento" },
  { id: 3, caption: 'Tuberia 12" recubierta con concreto - Vista 3', tag: "Desmantelamiento" },
  { id: 4, caption: 'Tuberia 12" recubierta con concreto - Vista 4', tag: "Desmantelamiento" },
  // Instalacion tuberia flexible: 3 items
  { id: 5, caption: 'Instalacion tuberia flexible 2" y 4" - Vista 1', tag: "Instalacion tuberia flexible" },
  { id: 6, caption: 'Instalacion tuberia flexible 2" y 4" - Vista 2', tag: "Instalacion tuberia flexible" },
  { id: 7, caption: 'Instalacion tuberia flexible 2" y 4" - Vista 3', tag: "Instalacion tuberia flexible" },
  // Monoboya 42": 6 items
  { id: 8, caption: 'Monoboya 42" Covenas - Colombia - Vista 1', tag: 'Monoboya 42"' },
  { id: 9, caption: 'Monoboya 42" Covenas - Colombia - Vista 2', tag: 'Monoboya 42"' },
  { id: 10, caption: 'Monoboya 42" Covenas - Colombia - Vista 3', tag: 'Monoboya 42"' },
  { id: 11, caption: 'Monoboya 42" Covenas - Colombia - Vista 4', tag: 'Monoboya 42"' },
  { id: 12, caption: 'Monoboya 42" Covenas - Colombia - Vista 5', tag: 'Monoboya 42"' },
  { id: 13, caption: 'Monoboya 42" Covenas - Colombia - Vista 6', tag: 'Monoboya 42"' },
  // Buzos / Inspeccion pilotes: 4 items
  { id: 14, caption: "Buzos - Inspeccion pilotes Muelle 2 y 3 - Vista 1", tag: "Buzos / Inspeccion pilotes" },
  { id: 15, caption: "Buzos - Inspeccion pilotes Muelle 2 y 3 - Vista 2", tag: "Buzos / Inspeccion pilotes" },
  { id: 16, caption: "Buzos - Inspeccion pilotes Muelle 2 y 3 - Vista 3", tag: "Buzos / Inspeccion pilotes" },
  { id: 17, caption: "Buzos - Inspeccion pilotes Muelle 2 y 3 - Vista 4", tag: "Buzos / Inspeccion pilotes" },
]

export const CONTACTO_INFO = {
  razonSocial: "SERVICIOS MARITIMOS DE LA COL C.A.",
  nombreComercial: "SERMACOL C.A.",
  direccion:
    "Calle Sandino Casa NRO. S/N. Urbanizacion Libertad. Ciudad Ojeda - Zulia.",
  zonaPostal: "4019",
  rif: "J-29573265-1",
  telefonos: [
    {
      nombre: "Katiuska Pena E.",
      numeros: ["0414-9601699", "0412-1646860"],
    },
    {
      nombre: "Guillermo E. Romero S.",
      numeros: ["0414-6311875", "0412-1625564"],
    },
    {
      nombre: "Juan J. Jimenez",
      numeros: ["0424-6542244", "0412-3342695"],
    },
    {
      nombre: "Robert Sunyovszky",
      numeros: ["0414-360-6969"],
    },
    {
      nombre: "CANTV",
      numeros: ["0265-6627932", "0265-8086466"],
    },
  ],
  emails: [
    "contacto@sermacol.com",
    "operaciones@sermacol.com",
    "proyectos@sermacol.com",
    "rrhh@sermacol.com",
    "admin@sermacol.com",
  ],
}

export const GALERIA_CATEGORIAS: GaleriaCategoria[] = [
  "Desmantelamiento",
  "Instalacion tuberia flexible",
  'Monoboya 42"',
  "Buzos / Inspeccion pilotes",
]

export const SERVICIO_CATEGORIAS: ServicioCategory[] = [
  "Ingenieria",
  "Geofisica",
  "Inspeccion",
  "Construccion",
  "Logistica",
  "Gestion",
]
