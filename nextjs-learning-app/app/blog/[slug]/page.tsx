import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPost, posts } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> } // params is async

// App Router version of getStaticPaths.
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: getPost(slug)?.title ?? 'Post not found' }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  )
}
