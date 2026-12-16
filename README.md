# Pixopixo Website

Public company, product and support website for Pixopixo, an interactive video platform. Built with Next.js 16, App Router, React, and TypeScript. The site uses plain CSS, system fonts, and no analytics, advertising, cookie, or runtime font scripts.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Required configuration

Review `src/config/site.ts` before publication. Values marked `REQUIRED` were not verifiable because this repository does not contain the Android App source. Run:

```bash
npm run check:required
```

Do not submit the site to Google Play until that command succeeds and the privacy data inventory matches the exact release artifact and Data Safety form.

## Validation

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Public routes

- `/`
- `/about`
- `/contact`
- `/privacy`
- `/terms`
- `/community-guidelines`
- `/support`
- `/delete-account`

See `docs/google-play-website-checklist.md` for the pre-release review.
