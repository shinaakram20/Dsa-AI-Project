import Link from 'next/link'
import { posts } from '@/lib/data'

export const metadata = { title: 'Blog' }

export default function Blog() {
  return (
    <>
      <h1>Blog</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
        ))}
      </ul>
      <p>Try <Link href="/blog/missing">a missing post</Link> or the redirect <a href="/old-blog/routing">/old-blog/routing</a>.</p>
    </>
  )
}
