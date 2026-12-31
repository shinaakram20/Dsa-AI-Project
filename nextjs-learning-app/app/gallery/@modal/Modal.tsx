'use client'

import { useRouter } from 'next/navigation'

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div>
        {children}
        <p><button onClick={() => router.back()}>Close</button></p>
      </div>
    </div>
  )
}
