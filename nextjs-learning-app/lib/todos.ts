// In-memory store: resets when the server restarts. Use a database in a real app.
export type Todo = { id: number; text: string; done: boolean }

type Store = { todos: Todo[]; nextId: number }
const g = globalThis as unknown as { todoStore?: Store }
const store = (g.todoStore ??= { todos: [{ id: 1, text: 'Learn Next.js', done: false }], nextId: 2 })

export const listTodos = () => store.todos
export const findTodo = (id: number) => store.todos.find((t) => t.id === id)

export function addTodo(text: string) {
  const todo = { id: store.nextId++, text, done: false }
  store.todos.push(todo)
  return todo
}

export function updateTodo(id: number, patch: Partial<Omit<Todo, 'id'>>) {
  const todo = findTodo(id)
  if (todo) Object.assign(todo, patch)
  return todo
}

export function removeTodo(id: number) {
  const i = store.todos.findIndex((t) => t.id === id)
  if (i === -1) return false
  store.todos.splice(i, 1)
  return true
}
