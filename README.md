# AR Cattle Farm

A mobile-first digital showroom for AR Cattle Farm, a venture of AR Enterprises. Built with Vite + React and intentionally kept small: one config file, no CMS, no heavy libraries, and a single `/gallery` route.

## Run locally

1. Install Node.js 18 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.

To make a production build, run `npm run build`. Preview it with `npm run preview`.

## Change the content

Open [`src/config.js`](./src/config.js). Everything a non-developer is likely to change lives in the `farm` object:

- `name`, `eyebrow`, and `intro` control the visible copy.
- `phoneDisplay`, `phoneLink`, `whatsappLink`, and `address` control contact details.
- `heroImage` and each `images[].src` are replaceable image URLs. Keep the matching `alt` text accurate.
- `video` is the background video URL.

For best mobile performance, use compressed `.webp` images around 1600px wide and an H.264 `.mp4` video under 8–12MB. You can replace the placeholder QR graphic in `src/main.jsx` with a real QR image once the final domain is known.

## Deploy free

### Vercel

Import the repository in Vercel. It detects Vite automatically. The build command is `npm run build` and the output directory is `dist`.

### Netlify

Create a new site from the repository. Use build command `npm run build` and publish directory `dist`.

The site is a static build, so no database or environment variables are required. The gallery is a client-side path; configure your host to serve `index.html` as a fallback if direct visits to `/gallery` are not handled automatically.

## Creative direction

The revised direction is mature and established: a Paris-influenced editorial layout translated through Pakistani materials and atmosphere — parchment, Lahore brick, warm stone, tobacco ink and brass. Typography is restrained, photography is treated like a hospitality brochure, and the copy is direct rather than trendy. The site never shows prices or inventory language, so it stays a digital showroom rather than a shop.
