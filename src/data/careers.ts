// Open positions and copy for /empleo, carried over from the previous site.
// To close an offer set `open: false`: its page stays up, so links shared
// elsewhere keep working, but the form is replaced by a "closed" notice.

import { SITE } from './site';

export interface Job {
  slug: string;
  open: boolean;
  datePosted: string; // YYYY-MM-DD
  validThrough: string; // YYYY-MM-DD
  title: string;
  shortTitle: string;
  metaDescription: string;
  summary: string;
  facts: { label: string; value: string }[];
  about: string[];
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  offer: string[];
  process: { title: string; desc: string }[];
  stack: string[];
}

export const WHY = [
  { title: 'Producto propio', body: 'Trabajas en Bipsy, nuestro producto, no en proyectos que se entregan y se olvidan. Lo que construyes hoy lo usan negocios reales mañana.' },
  { title: 'Impacto desde el día uno', body: 'Sin capas de gestión. Propones, decides y ves el resultado de tu trabajo en producción en semanas, no en trimestres.' },
  { title: 'Ingeniería cuidada', body: 'Revisiones de código, tests y tiempo para hacer las cosas bien. Preferimos menos funcionalidades y mejor hechas.' },
];

export const JOBS: Job[] = [
  {
    slug: 'full-stack-developer',
    open: false,
    datePosted: '2026-09-17',
    validThrough: '2026-12-31',
    title: 'Full Stack Developer (Flutter, Angular y Spring Boot)',
    shortTitle: 'Full Stack Developer',
    metaDescription: 'Buscamos Full Stack Developer con 1 año de experiencia en Flutter, Angular y Spring Boot para construir Bipsy, la plataforma de reservas de Giralabs. Envía tu CV.',
    summary: 'Buscamos a una persona desarrolladora full stack que quiera construir producto propio de principio a fin: apps móviles en Flutter, paneles web en Angular y servicios en Spring Boot. Trabajarás en Bipsy, la plataforma de reservas para barberías, peluquerías y centros de estética de Giralabs.',
    facts: [
      { label: 'Equipo', value: 'Producto, Bipsy' },
      { label: 'Ubicación', value: 'Sevilla, España' },
      { label: 'Modalidad', value: 'Híbrido (Sevilla) o remoto desde España' },
      { label: 'Contrato', value: 'Jornada completa, contrato indefinido' },
      { label: 'Experiencia', value: 'Mínimo 1 año de experiencia profesional' },
      { label: 'Salario', value: 'Según experiencia y valía' },
    ],
    about: [
      'Bipsy es el producto propio de Giralabs: un ecosistema de reservas para barberías, peluquerías y centros de estética. Son dos apps conectadas por el mismo motor: Bipsy, para que el cliente descubra negocios y reserve cita, y Bipsy Business, para que el negocio gestione agenda, servicios, equipo y clientes desde el móvil.',
      'Las dos apps ya están publicadas en el App Store y en Google Play. Eso significa decisiones técnicas reales, código que llega a producción y usuarios que te dan feedback sobre lo que has construido.',
    ],
    responsibilities: [
      'Desarrollar nuevas funcionalidades de las apps Bipsy y Bipsy Business con Flutter y Dart, cuidando rendimiento, accesibilidad y la calidad visual.',
      'Construir y mantener los paneles web de gestión y administración en Angular y TypeScript.',
      'Diseñar e implementar APIs REST y servicios de backend con Java y Spring Boot: reservas, disponibilidad, pagos y notificaciones.',
      'Modelar datos y escribir consultas eficientes sobre bases de datos relacionales (PostgreSQL).',
      'Escribir tests, participar en revisiones de código y mantener una base de código limpia y documentada.',
      'Colaborar con diseño y producto para convertir el feedback de los negocios en mejoras concretas.',
      'Participar en la publicación y el mantenimiento de las apps en App Store y Google Play.',
    ],
    requirements: [
      'Al menos 1 año de experiencia profesional como desarrollador/a (full stack, frontend, móvil o backend).',
      'Experiencia desarrollando apps con Flutter y Dart: widgets, navegación, gestión de estado (Riverpod, Bloc, Provider o similar) y consumo de APIs.',
      'Conocimientos sólidos de Angular y TypeScript: componentes, servicios, routing, formularios reactivos y RxJS.',
      'Experiencia con Java y Spring Boot: APIs REST, Spring Data JPA, validación y seguridad básica (Spring Security, JWT).',
      'Conocimientos de bases de datos relacionales y SQL (PostgreSQL, MySQL o similar).',
      'Manejo fluido de Git y flujos de trabajo con ramas y pull requests.',
      'Fundamentos de HTML, CSS y diseño responsive.',
      'Capacidad para leer documentación técnica en inglés.',
      'Español fluido y buena comunicación en equipo.',
    ],
    niceToHave: [
      'Supabase, Firebase u otros backends como servicio.',
      'Docker y despliegues en la nube (AWS, GCP o similar).',
      'CI/CD con GitHub Actions o Codemagic.',
      'Testing: unit tests y widget tests en Flutter, JUnit y Mockito en Spring.',
      'Experiencia publicando apps en App Store y Google Play.',
      'Integraciones de pago (Stripe o Redsys) y notificaciones push.',
      'Interés por el diseño de producto y la experiencia de usuario, y soltura con Figma.',
    ],
    offer: [
      'Contrato indefinido a jornada completa.',
      'Salario competitivo acorde a tu experiencia.',
      'Modelo híbrido en Sevilla o remoto desde España, con horario flexible.',
      'Construir un producto propio y ver tu trabajo en manos de usuarios reales.',
      'Equipo pequeño: tu opinión técnica cuenta y tu impacto se nota desde el primer día.',
      'Presupuesto para formación, cursos y certificaciones.',
      'Equipo de trabajo a tu elección.',
    ],
    process: [
      { title: 'Revisión del CV', desc: 'Leemos cada candidatura y respondemos a todas, tanto si seguimos adelante como si no, en un máximo de 10 días laborables.' },
      { title: 'Primera conversación', desc: 'Videollamada de 30 minutos para conocernos, hablar de tu experiencia y resolver tus dudas sobre Bipsy.' },
      { title: 'Entrevista técnica', desc: 'Repasamos juntos un ejercicio práctico corto sobre Flutter, Angular y Spring. Sin pizarras ni preguntas trampa.' },
      { title: 'Oferta', desc: 'Conversación final con el equipo y propuesta de incorporación.' },
    ],
    stack: [
      'Flutter',
      'Dart',
      'Angular',
      'TypeScript',
      'RxJS',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Git',
      'REST',
    ],
  },
];

export const jobBlocks = (job: Job) => [
  { title: 'Qué harás', items: job.responsibilities },
  { title: 'Qué buscamos', items: job.requirements },
  { title: 'Se valorará', items: job.niceToHave },
  { title: 'Qué ofrecemos', items: job.offer },
];

// Structured data for Google for Jobs. Expired postings can be penalised, so
// closed or out-of-date offers get none.
export function jobPosting(job: Job) {
  if (!job.open || new Date(`${job.validThrough}T23:59:59`) < new Date()) return null;
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `<p>${job.summary}</p>` + jobBlocks(job).map((b) => `<h3>${b.title}</h3>${list(b.items)}`).join(''),
    identifier: { '@type': 'PropertyValue', name: 'Giralabs', value: job.slug },
    datePosted: job.datePosted,
    validThrough: `${job.validThrough}T23:59:59+01:00`,
    employmentType: 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: 'Giralabs', sameAs: SITE.origin },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Sevilla', addressRegion: 'Andalucía', addressCountry: 'ES' } },
    applicantLocationRequirements: { '@type': 'Country', name: 'España' },
    jobLocationType: 'TELECOMMUTE',
  };
}
