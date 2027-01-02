// @ts-check
import { defineConfig } from 'astro/config';

// Addresses from the previous site that search engines and old links still
// point at. The list lives in vercel.json, where each one is a real permanent
// redirect; here they also become HTML redirects for any other host.
import vercel from './vercel.json' with { type: 'json' };

export default defineConfig({
  site: 'https://www.giralabs.es',
  server: { port: 4322, host: '127.0.0.1' },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
  // Fetch the next page while the pointer is still on its way to the click
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // patterns such as /empleo/:slug only mean something to Vercel
  redirects: Object.fromEntries(vercel.redirects.filter((r) => !r.source.includes(':')).map((r) => [r.source, r.destination])),
});
