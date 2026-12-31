'use client'

import { useState } from 'react'

export default function Counter({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)
  return (
    <div className="box">
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>
      {children}
    </div>
  )
}
