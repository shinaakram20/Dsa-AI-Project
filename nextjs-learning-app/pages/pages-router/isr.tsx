import type { GetStaticProps } from 'next'
import { now } from '@/lib/data'

export const getStaticProps: GetStaticProps<{ generatedAt: string }> = async () => {
  return { props: { generatedAt: now() }, revalidate: 10 }
}

export default function Page({ generatedAt }: { generatedAt: string }) {
  return (
    <>
      <h1>Incremental Static Regeneration</h1>
      <p>Generated at: <code>{generatedAt}</code></p>
      <p><code>revalidate: 10</code> rebuilds this page at most every 10 seconds.</p>
    </>
  )
}
