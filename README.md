# Giralabs — web

Website of Giralabs, a software studio in Seville: apps, websites and custom software.
Live at [giralabs.es](https://www.giralabs.es).

Built with [Astro](https://astro.build) as a fully static site, with Three.js for the
home scene (the water room and the glass capsule), GSAP + ScrollTrigger and Lenis
for scroll and reveal animations.

## Getting started

```sh
npm install
npm run dev      # http://localhost:4322
npm run build    # static output in dist/
npm run preview
```

## Structure

- `src/pages` — routes: home, projects (Bipsy, Pera Arcade, Fitmingo, Daniel Rayo), services, studio, blog, careers, contact and the legal pages.
- `src/components` — shared pieces such as the services list, the Bipsy stage and the footer.
- `src/scripts` — the WebGL scene (`scene.ts`), page interactions (`main.ts`) and ambient sound.
- `src/data` — site copy, navigation, FAQ, services (`services.ts`), legal texts, job offers (`careers.ts`) and the blog posts (`src/data/blog/*.md`).
- `public/img` — images and the project cover video.

Old URLs from the previous site (`/servicio/*`, `/nosotros`, `/proyecto/bipsy`, …)
are redirected in `vercel.json`.

The contact form posts to Formspree (`SITE.formAction` in `src/data/site.ts`).

The previous version of the site is kept in the `old` branch.

See [CONTRIBUTING.md](CONTRIBUTING.md) for branching and commit conventions.
