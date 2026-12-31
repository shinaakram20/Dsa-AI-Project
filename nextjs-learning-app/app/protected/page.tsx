import { logout } from '../login/actions'

export default function Page() {
  return (
    <>
      <h1>Protected page</h1>
      <p>You passed the proxy check.</p>
      <form action={logout}><button>Log out</button></form>
    </>
  )
}
