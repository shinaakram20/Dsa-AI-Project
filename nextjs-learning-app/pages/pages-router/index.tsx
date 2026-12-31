import Head from 'next/head'
import TopicList from '@/components/TopicList'
import { pagesRouterTopics } from '@/lib/topics'

export default function Page() {
  return (
    <>
      <Head><title>Pages Router</title></Head>
      <h1>Pages Router</h1>
      <p>Each file in <code>pages/</code> is a route. Data is loaded with special exported functions.</p>
      <TopicList topics={pagesRouterTopics} />
    </>
  )
}
