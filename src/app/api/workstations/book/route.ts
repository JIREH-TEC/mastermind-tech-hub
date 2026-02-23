import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, date, timeSlot, seats, message } = body

    // Validate input
    if (!name || !email || !phone || !date || !timeSlot || !seats) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check if user exists with this email, create if not
    let user = await db.user.findUnique({
      where: { email },
    })

    if (!user) {
      user = await db.user.create({
        data: {
          name,
          email,
          phone,
          role: 'STUDENT',
          password: 'temp', // Temporary password for guest bookings
        },
      })
    }

    // Create booking
    const booking = await db.workstationBooking.create({
      data: {
        userId: user.id,
        date,
        timeSlot,
        seats: parseInt(seats),
        message: message || null,
        status: 'pending',
      },
    })

    // Send email notification
    try {
      // Create transporter using Gmail
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER || 'techhubmastermind@gmail.com',
          pass: process.env.EMAIL_PASSWORD,
        },
      })

      // Email content
      const mailOptions = {
        from: `"Masterminds Tech Hub" <${process.env.EMAIL_USER || 'techhubmastermind@gmail.com'}>`,
        to: 'techhubmastermind@gmail.com',
        subject: `New Workstation Booking - ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #06b6d4;">New Workstation Booking Received</h2>
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0;">Booking Details:</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time Slot:</strong> ${timeSlot}</p>
              <p><strong>Number of Seats:</strong> ${seats}</p>
              ${message ? `<p><strong>Additional Message:</strong> ${message}</p>` : ''}
            </div>
            <p style="color: #666; font-size: 12px;">This booking was submitted through the Masterminds Tech Hub website.</p>
          </div>
        `,
      }

      // Send email
      await transporter.sendMail(mailOptions)
      console.log('Booking email sent successfully')
    } catch (emailError) {
      console.error('Error sending email:', emailError)
      // Continue even if email fails - booking is already saved
    }

    return NextResponse.json(
      { booking, message: 'Booking submitted successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
