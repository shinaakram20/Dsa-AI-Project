import { sleep } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default async function Team() {
  await sleep(800)
  return <div className="box">Team panel (took 800 ms)</div>
}
