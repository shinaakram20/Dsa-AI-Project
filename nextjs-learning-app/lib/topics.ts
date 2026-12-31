export type Topic = { href: string; title: string; summary: string }

export const appRouterTopics: Topic[] = [
  { href: '/rendering/ssg', title: 'SSG', summary: 'HTML built once at build time' },
  { href: '/rendering/ssr', title: 'SSR', summary: 'HTML built on every request' },
  { href: '/rendering/isr', title: 'ISR', summary: 'Static page regenerated on a timer or on demand' },
  { href: '/rendering/csr', title: 'CSR', summary: 'Data fetched in the browser' },
  { href: '/rendering/streaming', title: 'Streaming', summary: 'Suspense and loading.tsx' },
  { href: '/server-client', title: 'Server & Client Components', summary: "The 'use client' boundary and env vars" },
  { href: '/blog', title: 'Dynamic routes', summary: 'generateStaticParams, generateMetadata, not-found' },
  { href: '/docs/getting-started/install', title: 'Catch-all routes', summary: '[...slug] segments' },
  { href: '/navigation?tab=intro', title: 'Link & navigation', summary: 'Link, useRouter, usePathname, useSearchParams' },
  { href: '/actions', title: 'Server Actions', summary: 'Forms and mutations without an API route' },
  { href: '/api-demo', title: 'Route Handlers (API)', summary: 'GET, POST, PATCH, DELETE' },
  { href: '/parallel', title: 'Parallel routes', summary: 'Named @slots in one layout' },
  { href: '/gallery', title: 'Intercepting routes', summary: 'Open a route as a modal' },
  { href: '/protected', title: 'Proxy (middleware)', summary: 'Redirect before a page renders' },
  { href: '/error-demo', title: 'Error handling', summary: 'error.tsx boundaries' },
  { href: '/pricing', title: 'Route groups & images', summary: '(marketing) folder and next/image' },
]

export const pagesRouterTopics: Topic[] = [
  { href: '/pages-router/ssg', title: 'getStaticProps', summary: 'Static generation' },
  { href: '/pages-router/ssr', title: 'getServerSideProps', summary: 'Per-request rendering' },
  { href: '/pages-router/isr', title: 'revalidate', summary: 'Incremental Static Regeneration' },
  { href: '/pages-router/posts', title: 'getStaticPaths', summary: 'Dynamic static pages and fallback' },
  { href: '/pages-router/csr', title: 'CSR', summary: 'useEffect fetching' },
  { href: '/pages-router/router?count=1', title: 'useRouter', summary: 'query, push, shallow routing' },
]
