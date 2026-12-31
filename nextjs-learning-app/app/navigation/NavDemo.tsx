'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation' // not next/router

export default function NavDemo() {
  const router = useRouter()
  const pathname = usePathname()
  const tab = useSearchParams()?.get('tab') ?? 'none'

  return (
    <>
      <p>Pathname: <code>{pathname}</code>, tab: <code>{tab}</code></p>
      <div className="box">
        <Link href="?tab=intro">Link: intro</Link> {' | '}
        <Link href={{ pathname: '/navigation', query: { tab: 'api' } }}>Link with object href</Link> {' | '}
        <Link href="/blog" prefetch={false}>No prefetch</Link> {' | '}
        <Link href="?tab=replaced" replace>Replace history</Link>
      </div>
      <button onClick={() => router.push('?tab=push')}>router.push</button>{' '}
      <button onClick={() => router.replace('?tab=replace')}>router.replace</button>{' '}
      <button onClick={() => router.refresh()}>router.refresh</button>{' '}
      <button onClick={() => router.back()}>router.back</button>
    </>
  )
}
