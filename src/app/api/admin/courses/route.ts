import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const courses = await db.course.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(courses)
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, duration, whoFor, skills, price, isActive } = body

    // Validate input
    if (!title || !description || !duration || !whoFor || !skills) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Create course
    const course = await db.course.create({
      data: {
        title,
        description,
        duration,
        whoFor,
        skills: Array.isArray(skills) ? skills.join(', ') : skills,
        price: price || null,
        isActive: isActive !== undefined ? isActive : true,
      },
    })

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
