import type { GetServerSideProps, InferGetServerSidePropsType } from 'next'
import { now } from '@/lib/data'

type Props = { renderedAt: string; name: string }

export const getServerSideProps: GetServerSideProps<Props> = async ({ query, res }) => {
  res.setHeader('Cache-Control', 'no-store')
  const name = typeof query.name === 'string' ? query.name : 'stranger'
  return { props: { renderedAt: now(), name } }
}

export default function Page({ renderedAt, name }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <h1>getServerSideProps</h1>
      <p>Hello, {name}. Rendered at: <code>{renderedAt}</code></p>
      <p>Add <code>?name=Sam</code> to the URL.</p>
    </>
  )
}
