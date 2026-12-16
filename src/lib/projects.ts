export type ProjectCategory =
  | "web-app"
  | "website"
  | "website-blog"
  | "landing";

export type ProjectStatus =
  | "published"
  | "in-development"
  | "completed"
  | "unconfirmed";

export interface Project {
  id: number;
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: number | null;
  featured: boolean;
  technologies: string[];
  features: string[];
  tags: string[];
  image: string;
  gallery: string[];
  links: {
    demo: string | null;
    github: string | null;
    figma: string | null;
  };
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "sacos-pisco",
    name: "SACOS PISCO",
    title: "Sistema de Gestión de Incidencias TI",
    subtitle: "Gestión y seguimiento de soporte técnico",
    description:
      "Plataforma web para centralizar, gestionar y monitorear las incidencias tecnológicas de una organización.",
    longDescription:
      "Sistema de gestión de tickets orientado a optimizar los procesos de soporte técnico del área de TI de SACOS PISCO S.A.C. Permite centralizar las solicitudes de atención, realizar el seguimiento de incidencias, asignar responsables y generar reportes para facilitar la toma de decisiones.",
    client: "SACOS PISCO S.A.C.",
    industry: "Industrial y manufactura",
    category: "web-app",
    status: "published",
    year: 2026,
    featured: true,
    technologies: ["Supabase", "Docker", "Vercel"],
    features: [
      "Autenticación de usuarios",
      "Registro y gestión de tickets",
      "Asignación de responsables",
      "Seguimiento de estados de incidencias",
      "Historial de actividades",
      "Panel de indicadores",
      "Generación de reportes",
    ],
    tags: ["Help Desk", "ITSM", "Dashboard", "Gestión TI"],
    image: "/projects/sacos-pisco/cover.webp",
    gallery: [
      "/projects/sacos-pisco/dashboard.webp",
      "/projects/sacos-pisco/tickets.webp",
      "/projects/sacos-pisco/reports.webp",
    ],
    links: {
      demo: "https://web-sapisco.vercel.app/",
      github: "https://github.com/PaulBaFi/web-sapisco",
      figma:
        "https://www.figma.com/design/yKbcqitxThXZ8j6fKbIhQL/Control-de-Incidencias-%7C-SACOS-PISCO?node-id=0-1&t=FJeXmVFOCcVyVPLN-1",
    },
  },
  {
    id: 2,
    slug: "clinica-ballesteros",
    name: "Ballesteros",
    title: "Plataforma Web de Dermatología",
    subtitle: "Presencia digital y contenido especializado",
    description:
      "Sitio web corporativo con blog especializado, catálogo de tratamientos dermatológicos y canales de contacto para pacientes.",
    longDescription:
      "Plataforma digital diseñada para fortalecer la presencia en línea de la Clínica Dermatológica Ballesteros. Integra información médica, contenido educativo, búsqueda de tratamientos y canales de solicitud de citas, facilitando la comunicación entre la clínica y sus pacientes.",
    client: "Clínica Dermatológica Ballesteros",
    industry: "Salud y medicina estética",
    category: "website-blog",
    status: "published",
    year: 2025,
    featured: true,
    technologies: ["Astro", "React", "Tailwind", "Vercel"],
    features: [
      "Sitio web corporativo",
      "Blog dermatológico",
      "Catálogo de tratamientos",
      "Buscador de tratamientos y síntomas",
      "Comparador de antes y después",
      "Solicitud de citas médicas",
      "Integración con WhatsApp",
      "Integración con Google Maps",
    ],
    tags: ["Healthcare", "Blog", "Web Design", "UX/UI"],
    image: "/projects/ballesteros/cover.webp",
    gallery: [
      "/projects/ballesteros/home.webp",
      "/projects/ballesteros/treatments.webp",
      "/projects/ballesteros/blog.webp",
    ],
    links: {
      demo: "https://clinicadermatologicaballesteros.vercel.app/",
      github: "https://github.com/PaulBaFi/clinicadermatologicaballesteros",
      figma:
        "https://www.figma.com/design/OJU1BuSpyo8JNt8kMoLWU7/Cl%C3%ADnica-Ballesteros?node-id=0-1&t=3dBAiWzrWZ4LOgiy-1",
    },
  },
  {
    id: 3,
    slug: "bodega-espinoza",
    name: "Bodega Espinoza",
    title: "Sistema de Control de Inventarios",
    subtitle: "Digitalización de operaciones comerciales",
    description:
      "Sistema web orientado al control de productos, existencias y movimientos de inventario de un establecimiento comercial.",
    longDescription:
      "Solución tecnológica enfocada en digitalizar el control de inventarios de Bodega Espinoza, centralizando la información de productos y existencias para mejorar la organización comercial, reducir errores de registro y facilitar el control de mercancías.",
    client: "Bodega Espinoza",
    industry: "Comercio minorista",
    category: "web-app",
    status: "published",
    year: 2025,
    featured: true,
    technologies: ["Supnase", "Astro", "Vercel"],
    features: [
      "Autenticación de usuarios",
      "Inicio de sesión con Google",
      "Control de inventarios",
    ],
    tags: ["Inventory", "Retail", "Stock Management"],
    image: "/projects/bodega-espinoza/cover.webp",
    gallery: [],
    links: {
      demo: "https://bodegaespinoza.vercel.app/",
      github: null,
      figma: null,
    },
  },
  {
    id: 4,
    slug: "kong-san",
    name: "Kong San I",
    title: "Sitio Web Odontológico",
    subtitle: "Experiencia digital para pacientes",
    description:
      "Página web profesional para la promoción de servicios odontológicos, consulta de tratamientos y solicitud de citas.",
    longDescription:
      "Sitio web desarrollado para presentar los servicios odontológicos del Dr. Joaquin Kong San, ofreciendo una experiencia de navegación intuitiva que permite explorar tratamientos, identificar síntomas frecuentes y solicitar atención mediante canales de comunicación directa.",
    client: "Clínica Kong San I",
    industry: "Salud y odontología",
    category: "website",
    status: "published",
    year: 2026,
    featured: false,
    technologies: ["Astro", "React", "Tailwind", "Vercel"],
    features: [
      "Presentación profesional",
      "Catálogo de tratamientos odontológicos",
      "Filtrado de tratamientos por síntomas",
      "Formulario de solicitud de citas",
      "Comparador de antes y después",
      "Integración con WhatsApp",
      "Preguntas frecuentes",
    ],
    tags: ["Healthcare", "Dental", "Web Design", "UX/UI"],
    image: "/projects/kong-san/cover.webp",
    gallery: [
      "/projects/kong-san/home.webp",
      "/projects/kong-san/treatments.webp",
      "/projects/kong-san/booking.webp",
    ],
    links: {
      demo: "https://kongsan.vercel.app/",
      github: "https://github.com/PaulBaFi/kong-san-i",
      figma:
        "https://www.figma.com/design/KF7i2wR6QoPRR7vBBCCryr/Kong-San-I-Remastered?node-id=0-1&t=msVqwNdm4AFZbGuc-0",
    },
  },
  {
    id: 5,
    slug: "la-vina-de-huber",
    name: "La Viña de Húber",
    title: "Plataforma Web Gastronómica",
    subtitle: "Carta digital, pedidos y reservas",
    description:
      "Sitio web gastronómico con carta digital, selección de pedidos y solicitud de reservas mediante WhatsApp.",
    longDescription:
      "Plataforma web diseñada para digitalizar la experiencia comercial del restaurante La Viña de Húber. Permite presentar su identidad gastronómica, explorar platos y precios, seleccionar productos y solicitar reservas o pedidos a través de WhatsApp.",
    client: "La Viña de Húber",
    industry: "Gastronomía y restaurantes",
    category: "website",
    status: "published",
    year: 2025,
    featured: true,
    technologies: ["Astro", "JavaScript", "Vercel"],
    features: [
      "Carta gastronómica digital",
      "Catálogo de platos y precios",
      "Carrito de pedidos",
      "Pedidos mediante WhatsApp",
      "Formulario de solicitud de reservas",
      "Integración con redes sociales",
      "Información de horarios y ubicación",
    ],
    tags: ["Restaurant", "Digital Menu", "Booking", "UX/UI"],
    image: "/projects/la-vina-de-huber/cover.webp",
    gallery: [
      "/projects/la-vina-de-huber/home.webp",
      "/projects/la-vina-de-huber/menu.webp",
      "/projects/la-vina-de-huber/booking.webp",
    ],
    links: {
      demo: "https://lavinadehuber.vercel.app/",
      github: "https://github.com/PaulBaFi/lavinadehuber",
      figma: null,
    },
  },
  {
    id: 6,
    slug: "jurmer",
    name: "JURMER",
    title: "Sistema de Gestión Hotelera",
    subtitle: "Digitalización de operaciones hoteleras",
    description:
      "Solución web orientada a centralizar la administración de habitaciones, huéspedes y operaciones hoteleras.",
    longDescription:
      "Sistema de gestión hotelera concebido para optimizar los procesos administrativos y operativos de JURMER, facilitando la organización de la información, el control de la ocupación y la administración de los servicios de alojamiento.",
    client: "JURMER",
    industry: "Hotelería y turismo",
    category: "web-app",
    status: "unconfirmed",
    year: null,
    featured: true,
    technologies: [],
    features: [],
    tags: ["Hospitality", "PMS", "Hotel Management"],
    image: "/projects/jurmer/cover.webp",
    gallery: [],
    links: {
      demo: null,
      github: null,
      figma: null,
    },
  },
  {
    id: 7,
    slug: "valu",
    name: "VALÚ",
    title: "Sistema de Gestión Administrativa",
    subtitle: "Transformación digital para centros estéticos",
    description:
      "Plataforma administrativa orientada a centralizar las operaciones comerciales y la gestión de servicios de un centro estético.",
    longDescription:
      "Sistema web enfocado en la digitalización de los procesos administrativos de VALÚ Centro Estético, orientado a mejorar la organización de clientes, servicios, promociones, personal y actividades comerciales mediante una plataforma centralizada.",
    client: "VALÚ Centro Estético",
    industry: "Belleza y cuidado personal",
    category: "web-app",
    status: "unconfirmed",
    year: null,
    featured: true,
    technologies: [],
    features: [],
    tags: ["Beauty", "Business Management", "CRM"],
    image: "/projects/valu/cover.webp",
    gallery: [],
    links: {
      demo: null,
      github: null,
      figma: null,
    },
  },
  {
    id: 8,
    slug: "senku-education",
    name: "Senku Education",
    title: "Plataforma Educativa con Simulaciones",
    subtitle: "Aprendizaje interactivo de física",
    description:
      "Plataforma web educativa enfocada en la enseñanza de física mediante simulaciones interactivas que refuerzan el aprendizaje práctico.",
    longDescription:
      "Plataforma educativa diseñada para facilitar la comprensión de conceptos físicos mediante simulaciones interactivas desarrolladas con JavaScript. Implementa la metodología BEM para mantener una arquitectura CSS organizada, modular y escalable.",
    client: "Senku Education",
    industry: "Educación y tecnología",
    category: "website",
    status: "published",
    year: 2024,
    featured: false,
    technologies: ["HTML5", "CSS3", "JavaScript", "BEM", "Vercel"],
    features: [
      "Simulaciones interactivas de física",
      "Contenido educativo especializado",
      "Aprendizaje mediante experimentación virtual",
      "Interactividad mediante JavaScript",
      "Arquitectura CSS basada en BEM",
    ],
    tags: ["EdTech", "Physics", "Simulation", "Interactive Learning"],
    image: "/projects/senku-education/cover.webp",
    gallery: [],
    links: {
      demo: "https://senku-education.vercel.app/",
      github: null,
      figma: null,
    },
  },
  {
    id: 9,
    slug: "sanku-web",
    name: "Sanku",
    title: "Sitio Web de Atención Psicológica",
    subtitle: "Presencia digital y atención psicológica",
    description:
      "Sitio web moderno y responsivo para un centro de atención psicológica, optimizado para el rendimiento, la experiencia de usuario y la comunicación directa.",
    longDescription:
      "Sitio web desarrollado para fortalecer la presencia digital de un centro de atención psicológica, facilitando el acceso a información y la comunicación directa mediante WhatsApp. Su diseño responsivo prioriza la facilidad de navegación, la velocidad de carga y la experiencia del usuario.",
    client: "Centro Psicológico Sanku",
    industry: "Salud y psicología",
    category: "website",
    status: "published",
    year: 2024,
    featured: false,
    technologies: ["Vercel"],
    features: [
      "Presentación del centro psicológico",
      "Diseño web responsivo",
      "Comunicación directa mediante WhatsApp",
      "Optimización del rendimiento web",
      "Navegación centrada en el usuario",
    ],
    tags: ["Healthcare", "Psychology", "Web Design", "UX/UI"],
    image: "/projects/sanku-web/cover.webp",
    gallery: [],
    links: {
      demo: "https://sanku-web.vercel.app/",
      github: null,
      figma: null,
    },
  },
  {
    id: 10,
    slug: "arena-freestyle",
    name: "Arena Freestyle",
    title: "Landing Page de Eventos y Ticketing",
    subtitle: "Diseño UI/UX, sistema de diseño y contenido dinámico",
    description:
      "Diseño de landing page en modo oscuro para la promoción, descubrimiento y venta de entradas de conciertos, deportes extremos y eventos en vivo.",
    longDescription:
      "Propuesta integral de diseño UI/UX para Arena Freestyle, una plataforma de eventos y venta de entradas. El proyecto abarca la conceptualización visual en modo oscuro, la creación de un sistema de diseño escalable basado en componentes reutilizables, vistas adaptables (responsive) y la automatización de datos reales mediante el plugin Google Sheets Sync en Figma.",
    client: "Arena Freestyle",
    industry: "Entretenimiento y eventos",
    category: "landing",
    status: "published",
    year: 2026,
    featured: true,
    technologies: ["Figma", "Google Sheets Sync"],
    features: [
      "Sistema de diseño y librería de componentes",
      "Diseño responsivo multi-dispositivo",
      "Carga dinámica de datos con Google Sheets Sync",
      "Carrusel principal de eventos destacados",
      "Buscador y filtrado por categorías y recintos",
      "Tarjetas interactivas de cartelera y preventa",
      "Suscripción a boletín de novedades",
    ],
    tags: ["Landing Page", "UI/UX Design", "Design System", "Ticketing"],
    image: "/projects/arena-freestyle/cover.webp",
    gallery: [
      "/projects/arena-freestyle/desktop.webp",
      "/projects/arena-freestyle/responsive.webp",
      "/projects/arena-freestyle/design-system.webp",
    ],
    links: {
      demo: "https://arena-freestyle.vercel.app/",
      github: "https://github.com/PaulBaFi/arena-freestyle",
      figma:
        "https://www.figma.com/design/gS3AKA8jUSahT3m6RDcscF/Arena-Freestyle?node-id=0-1&t=sr7jBDpsbTsvvWC4-1",
    },
  },
];

export default projects;

export const projectCategories = [
  { id: "all", label: "Todos los proyectos" },
  { id: "web-app", label: "Sistemas web" },
  { id: "website", label: "Sitios web" },
  { id: "website-blog", label: "Web y blog" },
] as const;

export const categoryLabels: Record<ProjectCategory, string> = {
  "web-app": "Sistema web",
  website: "Sitio web",
  "website-blog": "Sitio web y blog",
  landing: "Landing Page",
};

export const statusLabels: Record<ProjectStatus, string> = {
  published: "Publicado",
  "in-development": "En desarrollo",
  completed: "Finalizado",
  unconfirmed: "Por confirmar",
};

export const getFeaturedProjects = () =>
  projects.filter((project) => project.featured);

export const getPublishedProjects = () =>
  projects.filter((project) => project.status === "published");

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getProjectsByCategory = (category: ProjectCategory) =>
  projects.filter((project) => project.category === category);

export const projectStats = {
  total: projects.length,
  webApps: projects.filter((p) => p.category === "web-app").length,
  websites: projects.filter(
    (p) => p.category === "website" || p.category === "website-blog",
  ).length,
  published: projects.filter((p) => p.status === "published").length,
  industries: new Set(projects.map((p) => p.industry)).size,
};
