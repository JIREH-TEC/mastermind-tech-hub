import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const { isRead } = body

    if (isRead === undefined) {
      return NextResponse.json({ error: 'isRead is required' }, { status: 400 })
    }

    const contact = await db.contactSubmission.update({
      where: { id },
      data: { isRead },
    })

    return NextResponse.json(contact)
  } catch (error) {
    console.error('Error updating contact:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
