import { headers } from 'next/headers'
import { now } from '@/lib/data'

export const metadata = { title: 'SSR' }
export const dynamic = 'force-dynamic'

export default async function Page() {
  const userAgent = (await headers()).get('user-agent')
  return (
    <>
      <h1>Server-Side Rendering</h1>
      <p>Rendered at: <code>{now()}</code> (changes on every refresh)</p>
      <p>Your user agent, read on the server: <code>{userAgent}</code></p>
      <p>Pages Router equivalent: <code>getServerSideProps</code>.</p>
    </>
  )
}
