# cameronamos.com

The official site of comedian Cam Amos. Saving to `main` publishes it through Vercel.

**To change words, videos, show dates or the booking email, edit `content.ts`.** Past shows drop off by themselves.

- `App.tsx` and `components/`: the pages
- `seo.ts`: page titles, descriptions and the data Google reads
- `scripts/prerender.mjs`: writes each page as finished HTML during the build

Run it locally with `npm install` and `npm run dev`. Never put API keys in this project: everything here ends up public.
