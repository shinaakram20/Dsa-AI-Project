import { Suspense } from 'react'
import { sleep } from '@/lib/data'

export const metadata = { title: 'Streaming' }
export const dynamic = 'force-dynamic'

async function Slow({ ms, label }: { ms: number; label: string }) {
  await sleep(ms)
  return <div className="box">{label} ready after {ms} ms</div>
}

export default function Page() {
  return (
    <>
      <h1>Streaming with Suspense</h1>
      <p>This text is sent immediately. Each box streams in when its data is ready.</p>
      <Suspense fallback={<div className="box">Loading profile...</div>}>
        <Slow ms={1000} label="Profile" />
      </Suspense>
      <Suspense fallback={<div className="box">Loading orders...</div>}>
        <Slow ms={2500} label="Orders" />
      </Suspense>
    </>
  )
}
