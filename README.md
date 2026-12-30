# Mobashir Ali — Technical SEO, GEO & AEO

Portfolio and consulting site for Mobashir Ali, who provides Technical SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO) for B2B SaaS companies, AI tools, and digital agencies.

Built with **React + Vite + Tailwind CSS + Framer Motion**. Production pages are prerendered to static HTML at build time.

## Local development

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Production build

```bash
npm run build      # outputs prerendered HTML to /dist
npm run preview    # preview the production build locally
```

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub / GitLab / Bitbucket).
2. Import the repo at https://vercel.com/new.
3. Vercel auto-detects Vite:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Add your custom domain `mobashirali.in` under **Settings → Domains**.

Unknown URLs return the prerendered `404.html` page with a real 404 status. Query URLs such as `/portfolio?project=rentdivider` still resolve to the portfolio page.

## Editing the key details

All booking links, email, and brand name live in [`src/constants.js`](src/constants.js):

- `CALENDLY_URL` — https://calendly.com/mobashirali0316/new-meeting
- `EMAIL` — ali@mobashirali.in
- `BRAND` — Mobashir Ali

Page titles, descriptions, and canonical URLs live in [`src/seo/site.js`](src/seo/site.js).

## Pages

Home · Services · Portfolio · RentDivider case study · About · FAQ · Contact · Privacy Policy · Terms
