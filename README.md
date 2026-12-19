# Mithun Thomas Portfolio

Personal portfolio website for Mithun Thomas, built with Next.js and deployed on Vercel.

Live site: <https://mithunthomas.vercel.app>
Repository: <https://github.com/mithun2003/Mithun-Portfolio>

## Features

- Responsive portfolio sections for projects, experience, skills, credentials, and contact information.
- Motion effects using Framer Motion and GSAP.
- Next.js metadata, JSON-LD structured data, sitemap, robots rules, and web app manifest.
- Optimized local and Unsplash images with `next/image`.
- GitHub activity data served through a Next.js route handler.
- Vercel Analytics in production.

## Technology

- Next.js 16 App Router, React 19, and TypeScript
- Tailwind CSS 4
- Framer Motion, GSAP, and Lucide React
- pnpm
- Vercel

## Prerequisites

- Node.js 22
- pnpm 11.19.0

## Local development

```sh
git clone https://github.com/mithun2003/Mithun-Portfolio.git
cd Mithun-Portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:3000>.

The GitHub activity endpoint uses the public GitHub API and does not require a token. To provide an optional higher API rate limit, set `GITHUB_TOKEN` in a local `.env.local` file.

### Crawler access

`app/robots.ts` allows public pages for common crawlers, including Bingbot, and explicitly allows `OAI-SearchBot`. Set `GPTBOT_ACCESS=disallow` in the build environment to block GPTBot training crawls; when unset or set to another value, GPTBot is allowed. This setting is independent of OAI-SearchBot and takes effect after rebuilding and deploying.

## Validation and production

```sh
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

`pnpm start` serves the production build after `pnpm build` completes.

## Deployment

The production site is hosted on Vercel. Connect the GitHub repository to a Vercel project and deploy the `main` branch. Pull requests can be validated by the included GitHub Actions workflow.
