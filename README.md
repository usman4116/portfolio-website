# Muhammad Usman Farhan · Editorial portfolio

An independent React/Vite portfolio with a responsive tile landing page, a filterable gallery, 18 case studies, education, Stack, contact, and a print-ready résumé.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The production build writes static HTML for every route, so deep links and content work without a client-side router. Serve `dist/` with directory indexes and real 404s. The Netlify configuration is ready for later review.

For an approved production deployment, set `SITE_ORIGIN=https://www.usmanfarhan.com` as shown in `.env.example`. This uses the existing live canonical host and enables absolute canonicals, breadcrumb structured data, social image URLs, and the sitemap. A local build emits no canonicals or sitemap and asks crawlers to stay out. The original `/projects/` and project slugs, `/research/`, and `/experience/` remain available. The interim `/portfolio/` routes redirect to their corresponding project URLs.

The content is based on previously verified project data. Visuals use public project captures, figures, and output where available, with clearly labeled original workflow illustrations as fallbacks. Green Digital POS is ongoing. Contact prepares an email draft and has no server submission or storage.

See [REFERENCE-MAP.md](REFERENCE-MAP.md) for the interaction audit.
