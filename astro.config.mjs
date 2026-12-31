// @ts-check
import { defineConfig } from 'astro/config';

// Addresses from the previous site that search engines and old links still
// point at. Each one lands on the closest page of the new site.
const SERVICE_SLUGS = [
  'aplicaciones-moviles',
  'paginas-web',
  'digitalizacion-empresas',
  'tiendas-online',
  'software-a-medida',
  'integracion-ia',
];

export default defineConfig({
  site: 'https://www.giralabs.es',
  server: { port: 4322, host: '127.0.0.1' },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
  // Fetch the next page while the pointer is still on its way to the click
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  redirects: {
    '/servicios': '/estudio',
    ...Object.fromEntries(SERVICE_SLUGS.map((s) => [`/servicio/${s}`, '/estudio'])),
    '/nosotros': '/estudio',
    '/proyecto/bipsy': '/proyectos/bipsy',
    '/proyecto/gipsi': '/proyectos/bipsy',
    '/cancel': '/contacto',
    // older English and pre-migration paths
    '/services': '/estudio',
    '/projects': '/proyectos',
    '/about': '/estudio',
    '/contact': '/contacto',
    '/privacy': '/privacidad',
    '/accessibility': '/accesibilidad',
    '/project/bipsy': '/proyectos/bipsy',
    '/careers': '/empleo',
    '/jobs': '/empleo',
    '/trabaja-con-nosotros': '/empleo',
    '/en': '/',
  },
});
