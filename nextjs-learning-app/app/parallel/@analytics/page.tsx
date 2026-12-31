import { sleep } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default async function Analytics() {
  await sleep(1600)
  return <div className="box">Analytics panel (took 1600 ms)</div>
}
