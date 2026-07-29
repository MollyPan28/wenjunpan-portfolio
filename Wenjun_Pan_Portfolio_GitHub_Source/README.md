# Wenjun Pan Portfolio

Independent React + Vite source for `wenjunpan.com`.

## What is included

- Responsive Chinese/English portfolio
- Project case interactions and animations
- Education, experience, process, about, and contact sections
- Resume, research paper, and poster PDFs
- Cloudflare Pages and Vercel compatibility

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The deployable static website is generated in `dist/`.

## Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 20 or later

After deployment, add `wenjunpan.com` under **Custom domains**. Cloudflare will
show the DNS record required for the domain. Add that record in Alibaba Cloud
DNS, then wait for domain and SSL verification.

## Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Add `wenjunpan.com` under **Settings → Domains**, then copy Vercel's required DNS
records into Alibaba Cloud DNS.
