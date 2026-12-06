# DocSpace Landing

Static multilingual marketing site for DocSpace (Astro + Tailwind).

## Local development

```bash
cd landing
npm install
npm run dev
```

Open the URL Astro prints (usually `http://localhost:4321`). Root `/` redirects to `/en/` or `/fa/` based on browser language.

## Build

```bash
cd landing
npm run build
```

Output is written to `landing/dist/` as plain HTML/CSS/JS — no Node server needed at runtime.

Preview the production build:

```bash
npm run preview
```

## Deploy to Vercel

1. Create a Vercel project from this repo.
2. Set **Root Directory** to `landing`.
3. Build command: `npm run build`
4. Output directory: `dist` (already set in `vercel.json`)

Vercel will serve the static site with locale paths like `/en/` and `/fa/`.

## Deploy to cPanel

1. On your machine: `cd landing && npm install && npm run build`
2. Upload **everything inside** `landing/dist/` to `public_html` (or a subdomain folder).
3. Keep the folder structure (`en/`, `fa/`, `_astro/`, etc.).

Optional: add an `.htaccess` in `public_html` if you want clean redirects for missing trailing slashes — Astro’s `directory` format already emits `/en/index.html`.

## Languages

| Locale | Status | Path |
| --- | --- | --- |
| English | Active | `/en/` |
| فارسی | Active | `/fa/` |
| العربية, Deutsch, Français, Italiano, Español | Stubbed for later | config in `src/i18n/config.ts` |

Copy lives in `src/i18n/*.json`. To enable another language: fill its JSON, add it to `activeLocales` in `src/i18n/config.ts`.

## Contact & GitHub

Edit `src/data/links.ts`:

```ts
export const links = {
  github: null, // e.g. 'https://github.com/org/docspace'
  email: 'mohmon.dev@gmail.com',
  telegram: 'https://t.me/mm_mohammad',
};
```

When `github` is set, the Contact card and footer link activate.

## Download links

Until GitHub Releases exist, buttons show **Coming soon**.

When you publish builds, edit `src/data/downloads.ts`:

```ts
export const downloadUrls = {
  mac: 'https://github.com/ORG/REPO/releases/download/vX.Y.Z/DocSpace.dmg',
  windows: 'https://github.com/ORG/REPO/releases/download/vX.Y.Z/DocSpace-Setup.exe',
  linux: 'https://github.com/ORG/REPO/releases/download/vX.Y.Z/DocSpace.AppImage',
};
```

Rebuild and redeploy. The hero CTA auto-detects OS and uses the matching URL when present.
