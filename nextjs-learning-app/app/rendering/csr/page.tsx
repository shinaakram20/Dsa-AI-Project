'use client'

import { useEffect, useState } from 'react'
import type { Todo } from '@/lib/todos'

export default function Page() {
  const [todos, setTodos] = useState<Todo[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/todos', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then(setTodos)
      .catch((e) => e.name !== 'AbortError' && setError(e.message))
    return () => controller.abort()
  }, [])

  return (
    <>
      <h1>Client-Side Rendering</h1>
      <p>The HTML arrives with a loading state; the browser then fetches the data.</p>
      {error ? <p>Failed: {error}</p> : !todos ? <p>Loading...</p> : (
        <ul>{todos.map((t) => <li key={t.id}>{t.text}</li>)}</ul>
      )}
      <p>For real apps, SWR or TanStack Query add caching and refetching.</p>
    </>
  )
}
