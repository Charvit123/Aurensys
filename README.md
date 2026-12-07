<p align="center">
  <img src="public/logo-dark.svg" alt="Aurensys" width="260" />
</p>

<p align="center"><strong>Engineering the Future.</strong></p>

# Aurensys — Company Website

The official marketing website for **Aurensys**, a software development & IT solutions company.

> Turning complex business challenges into effective software solutions.

## Tech stack

| Area        | Choice                                              |
| ----------- | --------------------------------------------------- |
| Framework   | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI          | React 19, plain JavaScript                          |
| Styling     | CSS Modules + global design tokens (`globals.css`)  |
| Animation   | [Framer Motion](https://www.framer.com/motion/) + CSS keyframes |
| Fonts       | Sora (headings) + Inter (body) via Fontsource — self-hosted, no Google request |
| Contact     | [Web3Forms](https://web3forms.com) — form submissions emailed to info@aurensys.com |
| Hosting     | Vercel (recommended)                                |

## Pages

| Route               | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| `/`                 | Home — hero, services, values, process, commitments, selected work (shown once projects exist), CTA |
| `/about`            | About us — story, mission/vision/promise, values, how we work, tech stack |
| `/projects`         | “Coming soon” page while there are no projects; project grid with category filter once added |
| `/projects/[slug]`  | Project / case-study detail page                              |
| `/contact`          | Contact form, contact details, next steps, FAQ                |
| `*`                 | Custom 404                                                    |

`sitemap.xml` and `robots.txt` are generated automatically.

## Getting started

Requirements: **Node.js 20.9+** (Node 22 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint CLI with eslint-config-next (flat config: eslint.config.mjs)
```

## Contact form setup

Form submissions are emailed to **info@aurensys.com** through [Web3Forms](https://web3forms.com) (free, no
signup, no server code). One-time setup:

1. Open [web3forms.com](https://web3forms.com), enter `info@aurensys.com` under *Create your Access Key*.
2. Copy the access key from the email you receive.
3. Locally: add `NEXT_PUBLIC_WEB3FORMS_KEY=<key>` to `.env.local` and restart `npm run dev`.
4. On Vercel: add the same variable under **Project → Settings → Environment Variables**, then **Redeploy**.

Each email has the visitor's name, email, company, budget, services and message; pressing **Reply** answers the
visitor directly. A hidden honeypot field filters basic spam bots. Without a key the form falls back to opening
the visitor's email app.

## Editing content

Almost all text lives in `src/data/` — you rarely need to touch components.
See **[docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)** for step-by-step instructions (adding a real project, changing contact details, etc.).

## Deploying

Hosted on **Vercel** with automatic deploys: every push to `main` goes live, every pull request gets a preview
URL, and GitHub Actions checks lint + build on each commit.
One-time setup and day-to-day workflow: **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

## Documentation

| File | Purpose |
| --- | --- |
| [CHANGELOG.md](CHANGELOG.md) | Every change made to the project, newest first |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Workflow, conventions and how to update the changelog |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Folder structure and how the pieces fit together |
| [docs/BRAND.md](docs/BRAND.md) | Logo, colour palette, typography and voice |
| [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) | How to update text, projects and contact details |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Vercel auto-deploy setup, domains, rollbacks, CI |
| [CLAUDE.md](CLAUDE.md) | Instructions for AI assistants working on this repo |

## Before going live — checklist

- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` (`info@aurensys.com`) in Vercel → Environment Variables
- [ ] Set the final domain in `site.url`
- [ ] Connect the repo to Vercel (see `docs/DEPLOYMENT.md`)
- [ ] Add real case studies to `src/data/projects.js` when ready (the Projects page shows “Coming soon” until then)
- [ ] Set `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel so the contact form delivers to info@aurensys.com
- [ ] Add an Open Graph image (`src/app/opengraph-image.png`, 1200×630)

---

© Aurensys. All rights reserved.
