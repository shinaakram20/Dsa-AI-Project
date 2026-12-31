import type { GetStaticProps, InferGetStaticPropsType } from 'next'
import { now, posts, type Post } from '@/lib/data'

export const getStaticProps: GetStaticProps<{ builtAt: string; posts: Post[] }> = async () => {
  return { props: { builtAt: now(), posts } }
}

export default function Page({ builtAt, posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <h1>getStaticProps</h1>
      <p>Built at: <code>{builtAt}</code></p>
      <ul>{posts.map((p) => <li key={p.slug}>{p.title}</li>)}</ul>
    </>
  )
}
