import type { GetStaticPaths, GetStaticProps } from 'next'
import { getPost, posts, type Post } from '@/lib/data'

// Which dynamic pages to build ahead of time.
export const getStaticPaths: GetStaticPaths = async () => ({
  // Only the first two are prebuilt; the third is built on first visit.
  paths: posts.slice(0, 2).map((p) => ({ params: { slug: p.slug } })),
  fallback: 'blocking', // false = 404 for unlisted, true = show a fallback UI first
})

export const getStaticProps: GetStaticProps<{ post: Post }, { slug: string }> = async ({ params }) => {
  const post = getPost(params!.slug)
  if (!post) return { notFound: true }
  return { props: { post }, revalidate: 60 }
}

export default function Page({ post }: { post: Post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  )
}
