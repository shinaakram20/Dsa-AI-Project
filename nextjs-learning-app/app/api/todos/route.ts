import { NextRequest, NextResponse } from 'next/server'
import { addTodo, listTodos } from '@/lib/todos'

export const dynamic = 'force-dynamic'

// GET /api/todos?q=next
export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q')?.toLowerCase()
  const todos = listTodos()
  return NextResponse.json(q ? todos.filter((t) => t.text.toLowerCase().includes(q)) : todos)
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const text = typeof body?.text === 'string' ? body.text.trim() : ''
  if (!text || text.length > 100) {
    return NextResponse.json({ error: 'text must be 1 to 100 characters' }, { status: 400 })
  }
  return NextResponse.json(addTodo(text), { status: 201 })
}
