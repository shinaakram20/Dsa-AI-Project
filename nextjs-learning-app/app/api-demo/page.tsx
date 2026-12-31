'use client'

import { useState } from 'react'

export default function Page() {
  const [output, setOutput] = useState('Click a button')

  async function call(url: string, method = 'GET', body?: object) {
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    const text = res.status === 204 ? '' : JSON.stringify(await res.json(), null, 2)
    setOutput(`${method} ${url} -> ${res.status}\n${text}`)
  }

  return (
    <>
      <h1>Route Handlers</h1>
      <p>Defined in <code>app/api/**/route.ts</code>.</p>
      <button onClick={() => call('/api/todos')}>GET all</button>{' '}
      <button onClick={() => call('/api/todos', 'POST', { text: 'From the API demo' })}>POST</button>{' '}
      <button onClick={() => call('/api/todos/1', 'PATCH', { done: true })}>PATCH #1</button>{' '}
      <button onClick={() => call('/api/todos/999')}>GET missing</button>{' '}
      <button onClick={() => call('/api/hello')}>Pages API route</button>
      <pre>{output}</pre>
    </>
  )
}
