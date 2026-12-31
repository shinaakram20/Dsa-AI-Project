'use client'

import { useActionState } from 'react'
import { createTodo } from './actions'

export default function TodoForm() {
  const [state, action, pending] = useActionState(createTodo, {})
  return (
    <form action={action}>
      <input name="text" placeholder="New todo" aria-label="New todo" />{' '}
      <button disabled={pending}>{pending ? 'Adding...' : 'Add'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  )
}
