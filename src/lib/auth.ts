import { cookies } from 'next/headers'

export async function getUserFromRequest() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth_token')
    if (!token) return null
    
    // In a real app, you'd verify this with your database
    // For now, we'll use a simpler approach
    return null
  } catch (error) {
    console.error('Error getting user from request:', error)
    return null
  }
}

export async function setAuthToken(response: any, token: string) {
  try {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    
    response.cookies.set('auth_token', token, {
      expires: expiresAt,
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    })
  } catch (error) {
    console.error('Error setting auth token:', error)
  }
}

export async function clearAuthToken(response: any) {
  try {
    response.cookies.delete('auth_token')
  } catch (error) {
    console.error('Error clearing auth token:', error)
  }
}

export function isTokenValid(token: string | null): boolean {
  if (!token) return false
  // Simple validation - token should not be empty
  return token.length > 10
}
