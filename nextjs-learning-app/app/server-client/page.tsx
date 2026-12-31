import Counter from './Counter'

export const metadata = { title: 'Server & Client Components' }

// Server Component (the default): runs only on the server, can read secrets and databases.
export default function Page() {
  const hasSecret = Boolean(process.env.SECRET_MESSAGE)
  return (
    <>
      <h1>Server & Client Components</h1>
      <p>Server can read <code>SECRET_MESSAGE</code>: <code>{String(hasSecret)}</code> (the value is never sent to the browser).</p>
      <p>Public variable: <code>{process.env.NEXT_PUBLIC_APP_NAME ?? 'not set'}</code></p>
      <Counter>
        <p>This paragraph is server-rendered and passed into a Client Component as <code>children</code>.</p>
      </Counter>
    </>
  )
}
