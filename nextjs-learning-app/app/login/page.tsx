import { login } from './actions'

export default function Page() {
  return (
    <>
      <h1>Login</h1>
      <p>The proxy redirected you here because there is no demo session cookie.</p>
      <form action={login}><button>Log in (demo)</button></form>
    </>
  )
}
