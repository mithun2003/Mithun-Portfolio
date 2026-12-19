# SEO Configuration

The App Router SEO configuration is maintained in these files:

- `app/layout.tsx` defines the homepage metadata, canonical URL, social cards, robots metadata, and Person/WebSite JSON-LD.
- `app/sitemap.ts` lists the homepage, the only indexable route currently present.
- `app/robots.ts` allows public crawling and points crawlers to the generated sitemap.
- `public/manifest.json` defines the installable app metadata and its homepage section shortcuts.

The production URL is `https://mithunthomas.vercel.app`. When adding a new indexable route, add route-specific metadata and include its canonical URL in the sitemap. Keep credential and article links out until their destinations can be verified.
