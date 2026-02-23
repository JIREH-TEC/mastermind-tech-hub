# Email Configuration for Workstation Bookings

## Overview
The workstation booking form now sends email notifications to `techhubmastermind@gmail.com` whenever a booking is submitted.

## Setup Instructions

### 1. Generate a Gmail App Password

To send emails from Gmail, you need to create an App Password instead of using your regular password:

1. **Enable 2-Factor Authentication (2FA) on your Google Account:**
   - Go to https://myaccount.google.com/security
   - Sign in with `techhubmastermind@gmail.com`
   - Find "2-Step Verification" and turn it on

2. **Create an App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Sign in if prompted
   - Select "Mail" from the app dropdown
   - Select "Other (Custom name)" and enter "Masterminds Tech Hub Website"
   - Click "Generate"
   - Copy the 16-character password (format: `xxxx xxxx xxxx xxxx`)

### 2. Update Environment Variables

Open the `.env` file and replace the placeholder password:

```env
DATABASE_URL=file:/home/z/my-project/db/custom.db
EMAIL_USER=techhubmastermind@gmail.com
EMAIL_PASSWORD=your_actual_app_password_here
```

Replace `your_actual_app_password_here` with the 16-character App Password you generated (remove spaces).

### 3. Restart the Server

After updating the `.env` file, the server will automatically reload the environment variables. You can also manually restart:

```bash
bun run dev
```

## Testing the Email

After setup:
1. Go to the Workstations page: http://localhost:3000/workstations
2. Fill out the booking form and submit
3. Check `techhubmastermind@gmail.com` for the email notification

## Email Template

The email includes:
- Customer's name, email, and phone
- Preferred date and time slot
- Number of seats requested
- Additional message (if provided)

The email is styled with a professional HTML template using the Masterminds Tech Hub brand colors.

## Troubleshooting

### "Invalid login" error
- Ensure 2FA is enabled on the Google account
- Verify you're using an App Password, not your regular password
- Make sure there are no spaces in the password in the `.env` file

### Email not received
- Check spam/junk folder
- Verify the email address is correct in the code
- Check server logs for error messages

### Server not reloading after .env changes
- The Next.js dev server should auto-reload when `.env` changes
- If not, manually restart the server

## Security Notes

- **Never commit `.env` file to version control** - it's already in `.gitignore`
- **Use App Passwords only** - never use your regular Gmail password
- **Rotate App Passwords periodically** - for better security
- **Monitor email delivery** - check logs for any delivery failures

## Email Content Preview

Subject: `New Workstation Booking - {Customer Name}`

Body includes:
```
New Workstation Booking Received

Booking Details:
Name: John Doe
Email: john@example.com
Phone: +2348101050032
Date: 2025-02-15
Time Slot: 8:00 AM - 12:00 PM
Number of Seats: 2
Additional Message: [if provided]

This booking was submitted through the Masterminds Tech Hub website.
```
