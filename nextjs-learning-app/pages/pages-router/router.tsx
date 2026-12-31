import { useRouter } from 'next/router' // Pages Router hook

export default function Page() {
  const router = useRouter()
  if (!router.isReady) return <p>Loading...</p> // query is empty until ready
  const count = Number(router.query.count ?? 0)

  return (
    <>
      <h1>next/router</h1>
      <p>pathname: <code>{router.pathname}</code>, query: <code>{JSON.stringify(router.query)}</code></p>
      {/* shallow: change the URL without re-running data functions */}
      <button onClick={() => router.push({ query: { count: count + 1 } }, undefined, { shallow: true })}>
        Shallow push
      </button>{' '}
      <button onClick={() => router.push('/pages-router')}>Go to index</button>
    </>
  )
}
