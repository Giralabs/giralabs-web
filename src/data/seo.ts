// Structured data (schema.org) shared by every page.
import { SITE } from './site';
import type { Service } from './services';

export const abs = (path: string) => new URL(path, SITE.origin).href;
const ORG = { '@id': abs('/#organization') };

export const siteSchema = [
  {
    '@type': 'Organization',
    ...ORG,
    name: SITE.name,
    legalName: 'Giralabs Estudio de Software S.L.',
    url: abs('/'),
    logo: abs('/apple-touch-icon.png'),
    image: abs('/og-image.png'),
    description: 'Estudio de Sevilla que diseña y programa apps para iOS y Android, páginas web y software a medida.',
    email: SITE.email,
    telephone: SITE.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Sevilla', addressCountry: 'ES' },
    areaServed: 'ES',
    sameAs: SITE.socials.filter((s) => s.label === 'LinkedIn').map((s) => s.href),
  },
  { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: SITE.name, inLanguage: 'es', publisher: ORG },
];

const SECTIONS: Record<string, string> = { proyectos: 'Proyectos', servicios: 'Servicios', blog: 'Blog', empleo: 'Empleo' };

/** Inicio > section > page. Nothing on the home page. */
export function breadcrumbs(path: string, title: string) {
  const parts = path.split('/').filter(Boolean);
  if (!parts.length) return [];
  const items = parts.map((p, i) => ({
    name: i === parts.length - 1 ? title : SECTIONS[p] ?? p,
    item: abs('/' + parts.slice(0, i + 1).join('/')),
  }));
  return [{
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', item: abs('/') }, ...items].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
  }];
}

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceSchema = (s: Service) => ({
  '@type': 'Service',
  '@id': abs(`/servicios/${s.slug}#service`),
  name: s.h1.join(' '),
  serviceType: s.title,
  description: s.seoDescription,
  url: abs(`/servicios/${s.slug}`),
  provider: ORG,
  areaServed: [{ '@type': 'City', name: 'Sevilla' }, { '@type': 'Country', name: 'España' }],
});

/** One of our projects. `type` is the schema.org type that fits it best. */
export const projectSchema = (type: string, path: string, data: Record<string, unknown>) => ({
  '@type': type, '@id': abs(`${path}#project`), mainEntityOfPage: abs(path), inLanguage: 'es', creator: ORG, ...data,
});

export const articleSchema = (a: { title: string; description: string; date: string; slug: string; image?: string; tags?: string[] }) => ({
  '@type': 'BlogPosting',
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  image: a.image && abs(a.image),
  keywords: a.tags?.join(', '),
  inLanguage: 'es',
  author: { '@type': 'Organization', ...ORG, name: SITE.name, url: abs('/') },
  publisher: ORG,
  mainEntityOfPage: abs(`/blog/${a.slug}`),
});
