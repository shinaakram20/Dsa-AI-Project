import Link from 'next/link'
import { posts } from '@/lib/data'

export default function Page() {
  return (
    <>
      <h1>getStaticPaths</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.slug}><Link href={`/pages-router/posts/${p.slug}`}>{p.title}</Link></li>
        ))}
      </ul>
    </>
  )
}
