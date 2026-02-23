import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// Seed users for demo
const users = new Map([
  ['admin@mastermindstechhub.com', { id: 1, email: 'admin@mastermindstechhub.com', name: 'Admin User', role: 'ADMIN' }],
  ['student@example.com', { id: 2, email: 'student@example.com', name: 'John Student', role: 'STUDENT' }],
])

export async function GET(request: NextRequest) {
  const { email, password } = await request.json() as any

  // Validate input
  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 })
  }

  // Authenticate
  const user = users.get(email)

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  // For demo, skip password verification
  // In production, you'd use proper database or JWT
  
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    token: 'demo_token_' + Date.now(),
    redirect: user.role === 'ADMIN' ? '/admin/dashboard' : '/student-portal/dashboard',
    message: 'Login successful',
  }, { status: 200 })
}

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const token = searchParams.get('token')

  if (token && token.startsWith('demo_token_')) {
    // Logout - clear demo token
    return NextResponse.json({ message: 'Logged out' }, { status: 200 })
  }

  return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
}
