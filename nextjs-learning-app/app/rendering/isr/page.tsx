import { revalidatePath } from 'next/cache'
import { now } from '@/lib/data'

export const metadata = { title: 'ISR' }
export const revalidate = 10 // seconds

async function refresh() {
  'use server'
  revalidatePath('/rendering/isr')
}

export default function Page() {
  return (
    <>
      <h1>Incremental Static Regeneration</h1>
      <p>Generated at: <code>{now()}</code></p>
      <p>Cached for 10 seconds. After that, the next visit gets the old page while a new one is built.</p>
      <form action={refresh}>
        <button>Revalidate now (on demand)</button>
      </form>
    </>
  )
}
