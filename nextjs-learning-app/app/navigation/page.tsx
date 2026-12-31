import { Suspense } from 'react'
import NavDemo from './NavDemo'

export const metadata = { title: 'Navigation' }

export default function Page() {
  return (
    <>
      <h1>Link & navigation</h1>
      {/* useSearchParams needs a Suspense boundary on static pages */}
      <Suspense fallback={<p>Loading...</p>}>
        <NavDemo />
      </Suspense>
    </>
  )
}
