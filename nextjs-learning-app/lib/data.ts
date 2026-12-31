export type Post = { slug: string; title: string; body: string }

export const posts: Post[] = [
  { slug: 'rendering', title: 'Rendering strategies', body: 'SSG, SSR, ISR and CSR differ in when the HTML is produced.' },
  { slug: 'routing', title: 'File-system routing', body: 'Folders and files map to URLs.' },
  { slug: 'caching', title: 'Caching', body: 'Cache what you can, revalidate when data changes.' },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export const photos = [
  { id: '1', title: 'Sunrise', color: '#f97316' },
  { id: '2', title: 'Forest', color: '#16a34a' },
  { id: '3', title: 'Ocean', color: '#0284c7' },
]

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const now = () => new Date().toISOString()
