This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the homepage by modifying `src/app/[lang]/page.tsx`. The page auto-updates as you edit the file.

## English and Urdu

Every page exists in English (`/about`) and Urdu (`/ur/about`, right-to-left, Noto Nastaliq Urdu).

- All routes live under `src/app/[lang]/`. `src/proxy.ts` serves English at unprefixed URLs by rewriting them to `/en/...` internally, and redirects any `/en/...` URL to the clean one.
- Each page keeps its text in a `copy: Localized<...>` object with `en` and `ur` entries next to its layout; shared data in `src/content/` carries `ur` fields. Server components read the locale with `getLocale()` from `src/i18n/server.ts`; client components receive it as a prop.
- Build internal links with `localePath(locale, "/path")` from `src/i18n/config.ts`.
- Financial tables, document titles, people's names and the legal pages stay in English on Urdu pages, wrapped in `EnglishOnly` (`src/components/EnglishOnly.tsx`) so they render left-to-right.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Homepage film

The hero plays one 32-second loop in which every shot dissolves into the next, and the last into the first. `src/components/HeroFilm.tsx` plays it, `src/content/hero.ts` holds the scene descriptions and credits, and `scripts/hero-film/build.mjs` cuts it.

To change a shot, download the clips linked in `src/content/hero.ts` into a folder outside the repo, name them `tarbela.mp4`, `m2.mp4`, `tunnel.mp4`, `trucks.mp4` and `interchange.mp4`, then run:

```bash
FFMPEG=/path/to/ffmpeg node scripts/hero-film/build.mjs /path/to/clips
```

The plant shot is currently a camera move rendered from a company photo. To use real drone footage, add it to the folder as `plant.mp4` and give the `plant` shot its `from`, `step`, `wide` and `tall` settings. The wide Tarbela shot is upscaled and sharpened from a portrait source; this cannot restore missing detail. Only use footage the company owns or has licensed.

## GitHub Pages preview

`PAGES_BASE_PATH=/<repo-name> scripts/build-pages.sh` writes a static export to `out/`. It temporarily sets aside the server-only files (`src/proxy.ts`, the robots/sitemap routes and the catch-all 404 route), builds with `GITHUB_PAGES=1` (see `next.config.ts`), then copies the English pages from `out/en/` to the site root.
