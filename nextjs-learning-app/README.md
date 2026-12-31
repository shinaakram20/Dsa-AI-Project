# Next.js Learning Lab

One small live demo per topic, using Next.js 16 with both routers.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. To see SSG and ISR behave as they do in production
(in `dev` every page renders on each request):

```bash
npm run build && npm start
```

## Topic map

| Topic | App Router | Pages Router |
| --- | --- | --- |
| Static generation | `app/rendering/ssg` | `pages/pages-router/ssg.tsx` (`getStaticProps`) |
| Server rendering | `app/rendering/ssr` | `pages/pages-router/ssr.tsx` (`getServerSideProps`) |
| ISR | `app/rendering/isr` | `pages/pages-router/isr.tsx` |
| Client rendering | `app/rendering/csr` | `pages/pages-router/csr.tsx` |
| Static dynamic routes | `app/blog/[slug]` (`generateStaticParams`) | `pages/pages-router/posts/[slug].tsx` (`getStaticPaths`) |
| Navigation | `app/navigation` (`next/navigation`) | `pages/pages-router/router.tsx` (`next/router`) |
| API | `app/api/todos` | `pages/api` |
| Layout | `app/layout.tsx` | `pages/_app.tsx`, `pages/_document.tsx` |
| 404 | `app/not-found.tsx` | `pages/404.tsx` |

App Router only: Server and Client Components, Server Actions, streaming,
catch-all routes, parallel and intercepting routes, route groups, `error.tsx`.

Also: `proxy.ts` (formerly middleware), redirects and rewrites in
`next.config.ts`, environment variables, metadata, `next/image`.

## Rendering at a glance

| | When HTML is built | Good for |
| --- | --- | --- |
| SSG | Build time | Docs, marketing |
| ISR | Build time, then refreshed | Catalogs, blogs |
| SSR | Every request | Personalised or live pages |
| CSR | In the browser | Private dashboards, interactive widgets |

## Not covered

Cache Components (`cacheComponents` / `use cache`), real authentication, a
database, i18n, testing and deployment. The todo list is held in memory and
resets when the server restarts.
