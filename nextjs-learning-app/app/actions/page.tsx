import { listTodos } from '@/lib/todos'
import { deleteTodo, toggleTodo } from './actions'
import TodoForm from './TodoForm'

export const metadata = { title: 'Server Actions' }
export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <>
      <h1>Server Actions</h1>
      <TodoForm />
      <ul>
        {listTodos().map((t) => (
          <li key={t.id}>
            <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>{' '}
            <form action={toggleTodo.bind(null, t.id)} style={{ display: 'inline' }}><button>Toggle</button></form>{' '}
            <form action={deleteTodo.bind(null, t.id)} style={{ display: 'inline' }}><button>Delete</button></form>
          </li>
        ))}
      </ul>
    </>
  )
}
