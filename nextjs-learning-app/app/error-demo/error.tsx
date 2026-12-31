'use client' // error boundaries must be Client Components

export default function ErrorBoundary({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <>
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <button onClick={() => retry()}>Try again</button>
    </>
  )
}
