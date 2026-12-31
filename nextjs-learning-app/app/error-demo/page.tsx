'use client'

import { useState } from 'react'

export default function Page() {
  const [broken, setBroken] = useState(false)
  if (broken) throw new Error('Demo error thrown during render')
  return (
    <>
      <h1>Error handling</h1>
      <button onClick={() => setBroken(true)}>Throw an error</button>
    </>
  )
}
