# Hope Universal — Landing

Editorial-cinema landing page for **hopeuniversal.in**. Built with Next.js 15 (App Router) + Tailwind v4. Deploys to Vercel as-is.

## Run locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **Add New → Project** and import the repo.
3. Framework preset: **Next.js**. No env vars needed. Hit **Deploy**.
4. In **Settings → Domains**, add `hopeuniversal.in` and follow the DNS instructions Vercel shows you.

Or, from this folder:

```bash
npx vercel        # first time — links the project
npx vercel --prod # deploy to production
```

## Editing

- **Copy & sections** — [app/page.tsx](app/page.tsx)
- **Colors, fonts, grain** — [app/globals.css](app/globals.css)
- **Metadata / SEO** — [app/layout.tsx](app/layout.tsx)
- **Favicon** — [app/icon.svg](app/icon.svg)
