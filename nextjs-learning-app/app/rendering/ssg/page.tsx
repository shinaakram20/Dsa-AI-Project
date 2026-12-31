import { now } from '@/lib/data'

export const metadata = { title: 'SSG' }
export const dynamic = 'force-static'

export default function Page() {
  return (
    <>
      <h1>Static Site Generation</h1>
      <p>Rendered at: <code>{now()}</code></p>
      <p>Under <code>npm run build && npm start</code> this time never changes on refresh.</p>
      <p>Pages Router equivalent: <code>getStaticProps</code>.</p>
    </>
  )
}
