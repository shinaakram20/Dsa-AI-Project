import TopicList from '@/components/TopicList'
import { appRouterTopics, pagesRouterTopics } from '@/lib/topics'

export default function Home() {
  return (
    <>
      <h1>Next.js Learning Lab</h1>
      <h2>App Router (app/)</h2>
      <TopicList topics={appRouterTopics} />
      <h2>Pages Router (pages/)</h2>
      <TopicList topics={pagesRouterTopics} />
    </>
  )
}
