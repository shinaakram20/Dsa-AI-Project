import { NextResponse } from 'next/server'
import { findTodo, removeTodo, updateTodo } from '@/lib/todos'

type Context = { params: Promise<{ id: string }> }
const notFound = () => NextResponse.json({ error: 'Not found' }, { status: 404 })

export async function GET(_req: Request, { params }: Context) {
  const todo = findTodo(Number((await params).id))
  return todo ? NextResponse.json(todo) : notFound()
}

export async function PATCH(request: Request, { params }: Context) {
  const body = await request.json().catch(() => null)
  if (typeof body?.done !== 'boolean') {
    return NextResponse.json({ error: 'done must be a boolean' }, { status: 400 })
  }
  const todo = updateTodo(Number((await params).id), { done: body.done })
  return todo ? NextResponse.json(todo) : notFound()
}

export async function DELETE(_req: Request, { params }: Context) {
  return removeTodo(Number((await params).id)) ? new Response(null, { status: 204 }) : notFound()
}
