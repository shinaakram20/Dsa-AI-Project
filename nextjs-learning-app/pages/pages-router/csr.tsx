import { useEffect, useState } from 'react'

export default function Page() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('/api/hello')
      .then((r) => r.json())
      .then((d) => setMessage(d.message))
      .catch(() => setMessage('Request failed'))
  }, [])

  return (
    <>
      <h1>Client-side fetching</h1>
      <p>{message}</p>
    </>
  )
}
