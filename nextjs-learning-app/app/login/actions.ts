'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Demo only: this is NOT real authentication. Use a library such as Auth.js in real apps.
export async function login() {
  ;(await cookies()).set('demo-session', '1', { httpOnly: true, sameSite: 'lax', path: '/' })
  redirect('/protected')
}

export async function logout() {
  ;(await cookies()).delete('demo-session')
  redirect('/')
}
