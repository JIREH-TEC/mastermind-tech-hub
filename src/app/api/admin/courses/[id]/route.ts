import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Delete course (enrollments will be cascade deleted)
    await db.course.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Course deleted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
