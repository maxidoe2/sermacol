import type { Dictionary } from "./es"

const en: Dictionary = {
  nav: {
    quienesSomos: "About Us",
    vision: "Vision",
    mision: "Mission",
    equipo: "Team",
    servicios: "Services",
    equipos: "Equipment",
    proyectos: "Projects",
    galeria: "Gallery",
    contacto: "Contact",
    subtitleNavbar: "Subsea Engineering",
  },
  hero: {
    overline: "SERMACOL C.A.",
    title: "Comprehensive solutions in",
    titleHighlight: "subsea",
    titleEnd: "and offshore engineering",
    description:
      "Over a decade integrating technology, expertise, and allied companies to tackle the most demanding challenges in the offshore sector.",
    ctaServices: "Our services",
    ctaQuote: "Request a quote",
    stats: [
      { value: "17+", label: "Specialized services" },
      { value: "12+", label: "Projects completed" },
      { value: "2", label: "Countries of operation" },
    ],
    scrollLabel: "Scroll down",
    heroImageAlt:
      "SERMACOL industrial divers performing subsea operations",
  },
  quienesSomos: {
    overline: "About Us",
    title: "Experience and commitment in subsea engineering",
    description:
      "SERMACOL C.A. is a Venezuelan company specialized in subsea and offshore engineering. We are dedicated to solving complex problems by integrating allied companies and advanced technologies, generating effective results for our clients' operations in the maritime and industrial sector.",
    propuestas: [
      {
        titulo: "Integration",
        descripcion:
          "We coordinate allied companies to deliver complete and efficient solutions for every project.",
      },
      {
        titulo: "Technology",
        descripcion:
          "We apply cutting-edge technologies in subsea and offshore engineering.",
      },
      {
        titulo: "Results",
        descripcion:
          "We generate effective results that optimize our clients' operations.",
      },
    ],
  },
  visionMision: {
    overline: "Our Philosophy",
    title: "Vision & Mission",
    visionTitle: "Vision",
    visionText:
      "To be the preferred company for subsea and offshore engineering solutions.",
    misionTitle: "Mission",
    misionText:
      "To consistently provide the best and most effective solutions to our clients' subsea and offshore engineering challenges.",
  },
  equipo: {
    overline: "Our Team",
    title: "Team specialties",
    description:
      "We have highly qualified professionals in various disciplines of subsea and offshore engineering.",
    especialidades: [
      "Offshore marine operations",
      "Subsea engineering and construction",
      "Corrosion and mechanical integrity",
      "Port structure analysis",
      "Civil structures",
      "Industrial diving",
      "ROV operations and inspections",
      "Subsea NDT inspections (UT/MPI)",
    ],
  },
  servicios: {
    overline: "Our Services",
    title: "Specialized services",
    description:
      "We offer a wide range of subsea and offshore engineering services to meet our clients' needs.",
    searchPlaceholder: "Search services...",
    searchLabel: "Search services",
    all: "All",
    noResults: "No services found matching the selected filters.",
    categorias: {
      Ingenieria: "Engineering",
      Geofisica: "Geophysics",
      Inspeccion: "Inspection",
      Construccion: "Construction",
      Logistica: "Logistics",
      Gestion: "Management",
    },
    items: [
      {
        titulo: "Conceptual engineering (FEED) for offshore projects",
        descripcion:
          "Development of conceptual and basic engineering for offshore projects.",
        categoria: "Ingenieria",
      },
      {
        titulo: "Subsea cable and pipeline route surveys",
        descripcion:
          "Analysis and planning of optimal routes for subsea installation.",
        categoria: "Ingenieria",
      },
      {
        titulo: "Comprehensive offshore problem-solving",
        descripcion:
          "End-to-end resolution of complex offshore operational challenges.",
        categoria: "Ingenieria",
      },
      {
        titulo:
          "Geophysics: echo sounder bathymetry, side-scan sonar, sub-bottom profilers, DGPS offshore positioning",
        descripcion:
          "Complete geophysical surveys for subsea projects.",
        categoria: "Geofisica",
      },
      {
        titulo:
          "Port terminal structure and piling inspection",
        descripcion:
          "Condition assessment of port structures and piles.",
        categoria: "Inspeccion",
      },
      {
        titulo:
          "Preventive maintenance and repair of subsea piles",
        descripcion:
          "Maintenance and repair services for underwater piles.",
        categoria: "Construccion",
      },
      {
        titulo: "Dock and terminal dredging",
        descripcion:
          "Dredging operations to maintain operational depths.",
        categoria: "Construccion",
      },
      {
        titulo:
          "Offshore terminal inspection: single-buoy moorings (SBM/CALM)",
        descripcion:
          "Specialized inspection of offshore mooring and loading systems.",
        categoria: "Inspeccion",
      },
      {
        titulo: "Subsea cable installation",
        descripcion:
          "Installation of subsea power and communication cables.",
        categoria: "Construccion",
      },
      {
        titulo: "Flexible and rigid pipeline installation",
        descripcion:
          "Installation of subsea pipelines of various diameters.",
        categoria: "Construccion",
      },
      {
        titulo:
          "Surface-supplied industrial diving from dive support vessels",
        descripcion:
          "Professional diving operations with surface-supplied equipment.",
        categoria: "Logistica",
      },
      {
        titulo: "Vessel and structure decommissioning",
        descripcion:
          "Controlled dismantling of maritime structures.",
        categoria: "Construccion",
      },
      {
        titulo:
          "Subsea NDT inspections: ultrasonic testing and magnetic particle inspection",
        descripcion:
          "Non-destructive subsea testing for integrity assessment.",
        categoria: "Inspeccion",
      },
      {
        titulo:
          "Offshore crew transfer by vessel",
        descripcion:
          "Safe personnel transport to offshore installations.",
        categoria: "Logistica",
      },
      {
        titulo: "Offshore project management and auditing",
        descripcion:
          "Comprehensive management and supervision of offshore projects.",
        categoria: "Gestion",
      },
      {
        titulo:
          "Specialized consultants: subsea construction, PLEM, SBM-CALM moorings, cable and pipeline installation, offshore platform installation, tie-ins",
        descripcion:
          "Highly qualified personnel for specialized projects.",
        categoria: "Gestion",
      },
      {
        titulo: "ROV (remotely operated vehicle) inspections",
        descripcion:
          "Remote subsea inspections using remotely operated vehicles.",
        categoria: "Inspeccion",
      },
    ],
  },
  embarcaciones: {
    overline: "Vessels & Equipment",
    title: "Operational capabilities",
    description:
      "We have a fleet of vessels and specialized equipment for maritime and subsea operations.",
    highlights: [
      {
        titulo: "Vessels",
        descripcion:
          "Specialized boats for diving operations and offshore crew transfer.",
      },
      {
        titulo: "ROV & Inspection",
        descripcion:
          "Remotely operated vehicles for subsea inspections up to 150 m depth.",
      },
      {
        titulo: "Video & NDT",
        descripcion:
          "HD subsea video and non-destructive testing equipment for integrity evaluation.",
      },
      {
        titulo: "Positioning",
        descripcion:
          "USBL and DGPS-Omnistar systems for precise subsea and surface positioning.",
      },
    ],
    fullListTitle: "Complete equipment list",
    items: [
      "Surface-supplied diving boats",
      "Offshore crew transfer vessels",
      "Support cranes",
      "ROV for remote subsea inspections up to 150 m",
      "HD subsea video equipment",
      "Subsea ultrasonic thickness gauging equipment",
      "Subsea magnetic particle inspection equipment",
      "USBL real-time subsea positioning system",
      "DGPS-Omnistar satellite positioning system",
      "Echo sounder bathymetry geophysics equipment",
      "Side-scan sonar geophysics equipment",
      "Total station land surveying equipment",
      "Subsea ultra-thermic cutting and dismantling equipment",
    ],
  },
  proyectos: {
    overline: "Track Record",
    title: "Featured projects",
    description:
      "Our experience spans large-scale projects in Venezuela and Colombia.",
    items: [
      { titulo: '26" x 25 km pipeline diving, SUFAZ Project, Paraguana', badge: "Venezuela" },
      { titulo: '24" x 25 km pipeline diving, Poliducto Project, Paraguana', badge: "Venezuela" },
      { titulo: "Structure and piling inspection at Docks 2 & 3, Puerto Cabello", badge: "Venezuela" },
      { titulo: "Pile repair at Vopak Dock, Puerto Cabello", badge: "Venezuela" },
      { titulo: '42" single-buoy mooring installation, TLU-2 OCENSA, Colombia', badge: "Colombia" },
      { titulo: '24" single-buoy mooring installation, La Valeria, Santa Marta, Colombia', badge: "Colombia" },
      { titulo: "Subsea pipeline inspection of 300+ km across various diameters", badge: "Project" },
      { titulo: 'PLIDCO clamp repairs on 4"-24" subsea lines', badge: "Project" },
      { titulo: 'Subsea repairs using "Synthoglass" underwater curing tape system', badge: "Project" },
      { titulo: "Conceptual engineering route study for 5 subsea pipelines at Bajo Grande terminal", badge: "Venezuela" },
      { titulo: "Bathymetry and side-scan sonar geophysics at Bajo Grande", badge: "Venezuela" },
      { titulo: '16" pipeline coastal approach pre-dredge study', badge: "Project" },
    ],
  },
  galeria: {
    overline: "Gallery",
    title: "Our work in images",
    all: "All",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    viewLabel: "View",
    lightboxLabel: "Image viewer",
    categorias: [
      "Decommissioning",
      "Flexible pipeline installation",
      '42" Single-buoy mooring',
      "Divers / Piling inspection",
    ],
    items: [
      { id: 1, caption: '12" concrete-coated pipeline - View 1', tag: "Decommissioning" },
      { id: 2, caption: '12" concrete-coated pipeline - View 2', tag: "Decommissioning" },
      { id: 3, caption: '12" concrete-coated pipeline - View 3', tag: "Decommissioning" },
      { id: 4, caption: '12" concrete-coated pipeline - View 4', tag: "Decommissioning" },
      { id: 5, caption: '2" & 4" flexible pipeline installation - View 1', tag: "Flexible pipeline installation" },
      { id: 6, caption: '2" & 4" flexible pipeline installation - View 2', tag: "Flexible pipeline installation" },
      { id: 7, caption: '2" & 4" flexible pipeline installation - View 3', tag: "Flexible pipeline installation" },
      { id: 8, caption: '42" Single-buoy mooring, Covenas, Colombia - View 1', tag: '42" Single-buoy mooring' },
      { id: 9, caption: '42" Single-buoy mooring, Covenas, Colombia - View 2', tag: '42" Single-buoy mooring' },
      { id: 10, caption: '42" Single-buoy mooring, Covenas, Colombia - View 3', tag: '42" Single-buoy mooring' },
      { id: 11, caption: '42" Single-buoy mooring, Covenas, Colombia - View 4', tag: '42" Single-buoy mooring' },
      { id: 12, caption: '42" Single-buoy mooring, Covenas, Colombia - View 5', tag: '42" Single-buoy mooring' },
      { id: 13, caption: '42" Single-buoy mooring, Covenas, Colombia - View 6', tag: '42" Single-buoy mooring' },
      { id: 14, caption: "Divers - Piling inspection Docks 2 & 3 - View 1", tag: "Divers / Piling inspection" },
      { id: 15, caption: "Divers - Piling inspection Docks 2 & 3 - View 2", tag: "Divers / Piling inspection" },
      { id: 16, caption: "Divers - Piling inspection Docks 2 & 3 - View 3", tag: "Divers / Piling inspection" },
      { id: 17, caption: "Divers - Piling inspection Docks 2 & 3 - View 4", tag: "Divers / Piling inspection" },
    ],
  },
  contacto: {
    overline: "Contact",
    title: "Get in touch",
    description:
      "We are at your disposal to address your subsea and offshore engineering requirements.",
    datosTitle: "Company Information",
    razonSocialLabel: "Legal Name",
    rifLabel: "Tax ID",
    direccionTitle: "Address",
    zonaPostalLabel: "Postal Code",
    telefonosTitle: "Phone Numbers",
    emailsTitle: "Email",
    emailsBadge: "Editable",
    formTitle: "Request a Quote",
    formNombre: "Name",
    formNombrePlaceholder: "Your name",
    formEmpresa: "Company",
    formEmpresaPlaceholder: "Company name",
    formEmail: "Email",
    formEmailPlaceholder: "email@example.com",
    formTelefono: "Phone",
    formTelefonoPlaceholder: "+1 000 000 0000",
    formMensaje: "Message",
    formMensajePlaceholder: "Describe your requirements...",
    formSubmit: "Send Message",
    copyLabel: "Copy",
  },
  footer: {
    description:
      "Company specialized in subsea and offshore engineering, dedicated to generating effective results for our clients' operations.",
    legalName: "SERVICIOS MARITIMOS DE LA COL C.A.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    location: "Ciudad Ojeda - Zulia, Venezuela",
    postalLabel: "Postal Code",
    rights: "All rights reserved.",
  },
} as const

export default en
