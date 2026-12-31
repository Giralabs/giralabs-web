export const SITE = {
  name: 'Giralabs',
  origin: 'https://www.giralabs.es',
  email: 'soporte@giralabs.es',
  phone: '+34 601 80 21 22',
  phoneHref: 'tel:+34601802122',
  city: 'Sevilla',
  formAction: 'https://formspree.io/f/xvznwgob',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/giralabs' },
    { label: 'Instagram de Bipsy', href: 'https://www.instagram.com/bipsy_es/' },
  ],
};

export const NAV = [
  { n: '01', label: 'Inicio', href: '/' },
  { n: '02', label: 'Proyectos', href: '/proyectos' },
  { n: '03', label: 'Estudio', href: '/estudio' },
  { n: '04', label: 'Blog', href: '/blog' },
  { n: '05', label: 'Contacto', href: '/contacto' },
];

export const BIPSY = {
  appStore: 'https://apps.apple.com/es/app/bipsy/id6828380156',
  appStoreBusiness: 'https://apps.apple.com/es/app/bipsy-business/id6828380398',
  playStore: 'https://play.google.com/store/apps/details?id=com.gipsi.gipsi',
  playStoreBusiness: 'https://play.google.com/store/apps/details?id=com.gipsi.gipsi_business',
  web: 'https://bipsy.es',
  webBusiness: 'https://business.bipsy.es',
};

export const PERA_ARCADE = 'https://peraarcade.com';
export const GRUPO_PERA = 'https://grupopera.es';

/** danirayo3d.es does not resolve since at least 2027-01-01. Put its address
    back here and the case study shows the link to the site again. */
export const DANIEL_RAYO = '';

export const FAQ = [
  {
    q: '¿Qué tipos de aplicaciones desarrolláis?',
    a: 'Apps móviles para iOS y Android hechas con Flutter, páginas web rápidas con tecnologías actuales como Astro y Angular, y software a medida para digitalizar y automatizar los procesos de tu negocio.',
  },
  {
    q: '¿Cuánto tiempo se tarda en crear una app móvil?',
    a: 'Un MVP suele estar listo para producción en unas 16 semanas: descubrimiento (2 semanas), diseño UX/UI (3–4), desarrollo e integración (8–10) y, al final, pruebas y publicación en App Store y Google Play.',
  },
  {
    q: '¿Cómo se calcula el coste de mi proyecto?',
    a: 'Trabajamos con presupuestos cerrados y transparentes. Primero hacemos una fase corta de descubrimiento en la que definimos el alcance exacto; así no hay sorpresas y el precio acordado se mantiene.',
  },
  {
    q: '¿Qué soporte ofrecéis tras el lanzamiento?',
    a: 'Soporte técnico continuo, monitorización y sprints de mejora mensuales basados en datos reales de uso: nuevas funciones, seguridad y rendimiento.',
  },
  {
    q: '¿Puedo integrar inteligencia artificial en mis sistemas?',
    a: 'Sí: modelos de lenguaje, agentes que hacen tareas por ti y sistemas que leen y ordenan documentos, tanto en apps nuevas como en las que ya tienes.',
  },
  {
    q: '¿Cuándo compensa un software a medida?',
    a: 'Cuando tus procesos son únicos y las herramientas genéricas te obligan a cambiar tu forma de trabajar, o cuando lo que pagas en licencias por usuario frena el crecimiento de tu negocio.',
  },
];

export const SERVICES = [
  {
    n: '01',
    title: 'Apps móviles',
    tag: 'iOS · Android · Flutter',
    desc: 'Diseñamos y programamos apps para iOS y Android, pensadas para que la gente las use a diario sin complicarse.',
  },
  {
    n: '02',
    title: 'Páginas web',
    tag: 'Astro · Angular · SEO',
    desc: 'Webs a medida que cargan rápido, se ven bien en cualquier pantalla y aparecen en Google.',
  },
  {
    n: '03',
    title: 'Software a medida',
    tag: 'APIs · Cloud · Paneles',
    desc: 'Herramientas internas, APIs y plataformas que se adaptan a tu forma de trabajar, y no al revés.',
  },
  {
    n: '04',
    title: 'Digitalización',
    tag: 'Procesos · Automatización',
    desc: 'Quitamos el papel y las hojas de cálculo sueltas: conectamos tus herramientas y automatizamos lo repetitivo.',
  },
  {
    n: '05',
    title: 'Tiendas online',
    tag: 'E-commerce · Pagos',
    desc: 'Tiendas con pagos seguros, control de stock y un proceso de compra corto y claro.',
  },
  {
    n: '06',
    title: 'Inteligencia artificial',
    tag: 'LLMs · Agentes · RAG',
    desc: 'IA donde de verdad ahorra tiempo: asistentes que conocen tu negocio y agentes que hacen tareas por ti.',
  },
];
