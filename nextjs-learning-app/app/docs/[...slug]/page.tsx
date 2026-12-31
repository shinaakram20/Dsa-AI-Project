import Link from 'next/link'

export default async function Docs({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  return (
    <>
      <h1>Catch-all route</h1>
      <p>Segments: <code>{JSON.stringify(slug)}</code></p>
      <Link href="/docs/a/b/c">Try /docs/a/b/c</Link>
      <p><code>[[...slug]]</code> (double brackets) would also match <code>/docs</code>.</p>
    </>
  )
}
