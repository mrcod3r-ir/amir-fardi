# Morshed Amir Fardi — Resume Website (Next.js)

A creative, multilingual (English / فارسی / 中文) **single-page** resume website
for **Morshed Amir Fardi** — Zurkhaneh master, ritual music artist and sports
leader from Qom, Iran. Built with the **Next.js App Router**, **Tailwind CSS**,
client-side language switching, day/night theming, a Web3Forms contact form, and
build-time SEO (robots, sitemap, manifest, JSON-LD).

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requirements: Node 18.18+ (Node 20 recommended). Targets Next.js 14.2.

---

## One file to edit for all content

**`content/site.ts`** is the single source of truth. Every section reads from it.
Edit a string there (in `en`, `fa` and `zh`) and the whole site updates on the
next build — no other file holds copy.

---

## Languages

Three languages are switched **client-side** (one URL): `en`, `fa` (RTL), `zh`.
On first visit the site auto-detects from the browser language / timezone (and
remembers the choice in `localStorage`). Use the **EN / فا / 中** switch in the
navbar to change language at any time.

## Day / night theme

Auto-chosen per visitor from the **local hour** (night = 19:00–06:00) **or** the
OS `prefers-color-scheme`; the toggle in the navbar overrides and remembers the
choice. Palette: steel-blue, gold, teal and clay over charcoal (night) /
parchment (day).

---

## The page (single page, in order)

Hero (full-width background image) → stats → about → education → artistic &
musical career → Zurkhaneh sport career → management & executive → skills →
honors → contact → footer. The navbar links jump to the in-page sections.

---

## SEO (built at build time)

- `src/app/robots.ts` → `/robots.txt`
- `src/app/sitemap.ts` → `/sitemap.xml`
- `src/app/manifest.ts` → `/manifest.webmanifest`
- Site `metadata` (title, description, OpenGraph, Twitter, canonical) in `src/lib/seo.ts`
- JSON-LD `Person` structured data in the root layout

Set the production URL in `NEXT_PUBLIC_SITE_URL` (see env below) so canonical and
sitemap URLs are correct.

---

## Contact form (Web3Forms)

Web3Forms is used because it is **free** (get a key with just an email), needs
**no database**, and works perfectly with Next.js Route Handlers on the Vercel
Hobby tier. The access key stays **server-side** (`src/app/api/contact/route.ts`
forwards to Web3Forms) and a honeypot filters bots.

1. Get a free access key at <https://web3forms.com>.
2. Put it in `.env.local` (dev) and in Vercel → Settings → Environment Variables
   (prod) as `WEB3FORMS_ACCESS_KEY`.
3. Submissions arrive in your email.

---

## Deploy to Vercel (free, via Git)

1. Push this folder to a GitHub repository.
2. In Vercel → **Add New Project** → import the repo. Framework is auto-detected
   as Next.js (no build settings needed).
3. Add environment variables (Project → Settings → Environment Variables):
   - `WEB3FORMS_ACCESS_KEY` — your Web3Forms key
   - `NEXT_PUBLIC_SITE_URL` — e.g. `https://your-site.vercel.app`
4. Deploy. Subsequent pushes deploy automatically.

---

## Project structure

```
amir-fardi-site/
├─ content/site.ts             ← THE content file (edit everything here)
├─ public/assets/              ← hero.jpg (full-width hero bg), portrait.jpg
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            ← root layout (fonts, metadata, theme, providers)
│  │  ├─ page.tsx              ← renders <Home/>
│  │  ├─ globals.css           ← Tailwind + day/night theme variables
│  │  ├─ robots.ts  sitemap.ts  manifest.ts
│  │  └─ api/contact/route.ts  ← Web3Forms proxy (server-side key)
│  ├─ components/
│  │  ├─ Home.tsx              ← the single page (composes all sections)
│  │  ├─ LanguageProvider.tsx  ← client-side en/fa/zh context + detection
│  │  ├─ Navbar, Hero, Stats, About, Education, Timeline, Management,
│  │  │  Skills, Honors, Contact, ContactForm, Footer, Reveal, ui, ThemeScript
│  └─ lib/seo.ts               ← metadata + JSON-LD
├─ tailwind.config.ts  postcss.config.mjs  next.config.mjs  tsconfig.json
└─ package.json
```

---

## Information still to be provided

Shown as clearly-marked placeholders (`[To be provided]` / `[در حال تکمیل]` /
`[待补充]`) in `content/site.ts` — fill them in there:

- Contact: phone, email, social/website.
- Education: Master's specialization, university names, graduation years;
  Bachelor's university and year.
- Federation course grades / exact years for morshedi & coaching certifications.
- Foreign languages and proficiency level.

To replace the hero image, overwrite `public/assets/hero.jpg` (keep the same
name). To replace the portrait in the About section, overwrite
`public/assets/portrait.jpg`.
