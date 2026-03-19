'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { encrypt } from '@/lib/auth'

export async function login(formData) {
  const email = formData.get('email')
  const password = formData.get('password')
  
  // Simple check for demo purposes before Prisma is hooked up
  // In a real app we'd query the DB and bcrypt compare
  if (email && password) {
    const user = { id: 1, name: 'Admin User', email: email }
    
    // Create the session
    const expires = new Date(Date.now() + 2 * 60 * 60 * 1000)
    const session = await encrypt({ user, expires })

    // Save the session in a cookie
    const cookieStore = await cookies()
    cookieStore.set('session', session, { expires, httpOnly: true })

    redirect('/dashboard')
  }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.set('session', '', { expires: new Date(0) })
  redirect('/login')
}
