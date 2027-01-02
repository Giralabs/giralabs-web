// The address robots.txt and Search Console already know. Pages are found on
// their own, so a new one only has to exist to be listed.
import type { APIRoute } from 'astro';
import { POSTS } from '../data/posts';
import { JOBS } from '../data/careers';
import { HIRING } from '../data/site';
import { SERVICES } from '../data/services';
import { abs } from '../data/seo';

const HIDDEN = ['/404'];
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((f) => !f.includes('[') && !f.includes('/_'))
  .map((f) => f.slice(1).replace(/\.astro$/, '').replace(/\/index$/, '') || '/')
  .filter((p) => !HIDDEN.includes(p))
  .sort();

export const GET: APIRoute = () => {
  const urls = [
    ...pages.map((p) => ({ loc: abs(p), lastmod: p === '/blog' ? POSTS[0].frontmatter.date : undefined })),
    ...SERVICES.map((s) => ({ loc: abs(`/servicios/${s.slug}`), lastmod: undefined })),
    ...JOBS.filter((j) => HIRING && j.open).map((j) => ({ loc: abs(`/empleo/${j.slug}`), lastmod: j.datePosted })),
    ...POSTS.map((p) => ({ loc: abs(`/blog/${p.frontmatter.slug}`), lastmod: p.frontmatter.date })),
  ];
  const body = urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
