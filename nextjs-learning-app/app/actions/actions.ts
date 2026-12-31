'use server'

import { revalidatePath } from 'next/cache'
import { addTodo, findTodo, removeTodo, updateTodo } from '@/lib/todos'

export type FormState = { error?: string }

// Server Actions are public endpoints: always validate input (and check auth in real apps).
export async function createTodo(_prev: FormState, formData: FormData): Promise<FormState> {
  const text = String(formData.get('text') ?? '').trim()
  if (!text || text.length > 100) return { error: 'Enter 1 to 100 characters' }
  addTodo(text)
  revalidatePath('/actions')
  return {}
}

export async function toggleTodo(id: number) {
  const todo = findTodo(id)
  if (todo) updateTodo(id, { done: !todo.done })
  revalidatePath('/actions')
}

export async function deleteTodo(id: number) {
  removeTodo(id)
  revalidatePath('/actions')
}
