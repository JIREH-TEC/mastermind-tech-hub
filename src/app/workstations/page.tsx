'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Monitor, Wifi, Power, Clock, Coffee, MessageCircle, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'

export default function WorkstationsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '',
    seats: '1',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const timeSlots = [
    '8:00 AM - 12:00 PM',
    '12:00 PM - 4:00 PM',
    '4:00 PM - 8:00 PM',
    '8:00 AM - 4:00 PM (Full Day)',
    '12:00 PM - 8:00 PM (Full Day)',
  ]

  const amenities = [
    { icon: <Monitor className="h-5 w-5" />, text: 'High-Performance Computers' },
    { icon: <Wifi className="h-5 w-5" />, text: 'High-Speed Internet' },
    { icon: <Power className="h-5 w-5" />, text: 'Power Backup' },
    { icon: <Coffee className="h-5 w-5" />, text: 'Refreshments Available (at your own expense)' },
    { icon: <Clock className="h-5 w-5" />, text: 'Flexible Hours' },
    { icon: <CheckCircle2 className="h-5 w-5" />, text: 'Quiet Environment' },
  ]

  const whatsappNumber = '2348101050032'

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/workstations/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit booking')
      }

      const data = await response.json()
      toast.success('Booking submitted successfully!')
      setIsSuccess(true)

      // Redirect to WhatsApp after 2 seconds
      setTimeout(() => {
        const whatsappMessage = `Hello Masterminds Tech Hub, I have booked a workstation. Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Date: ${formData.date}
Time Slot: ${formData.timeSlot}
Seats: ${formData.seats}
Message: ${formData.message}`

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
        window.open(url, '_blank')

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          timeSlot: '',
          seats: '1',
          message: '',
        })
        setIsSuccess(false)
      }, 2000)
    } catch (error) {
      console.error('Error submitting booking:', error)
      toast.error('Failed to submit booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col">
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-12 w-12 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold mb-4">Booking Submitted!</h1>
              <p className="text-xl text-muted-foreground mb-6">
                Your workstation booking has been successfully submitted. We will redirect you to
                WhatsApp to confirm your booking.
              </p>
              <Button onClick={() => setIsSuccess(false)}>Book Another Workstation</Button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Freelancers{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Workstation
              </span>{' '}
              Booking
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Book a professional workstation equipped with modern technology, high-speed internet,
              and a productive environment to grow your freelance business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => {
                  const message = 'Hello Masterminds Tech Hub, I would like to book a workstation.'
                  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
                  window.open(url, '_blank')
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Book via WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Book Your Workstation</CardTitle>
                  <CardDescription>
                    Fill in the details below to reserve your workstation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="+234 810 105 0032"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date *</Label>
                        <Input
                          id="date"
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="timeSlot">Time Slot *</Label>
                        <Select
                          value={formData.timeSlot}
                          onValueChange={(value) => handleSelectChange('timeSlot', value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="seats">Number of Seats *</Label>
                        <Select
                          value={formData.seats}
                          onValueChange={(value) => handleSelectChange('seats', value)}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select seats" />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Seat' : 'Seats'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Message (Optional)</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Any special requirements or questions..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Booking'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Amenities Sidebar */}
            <div>
              <Card className="border-2 sticky top-20">
                <CardHeader>
                  <CardTitle>Workstation Amenities</CardTitle>
                  <CardDescription>Everything you need for productive work</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {amenities.map((amenity, index) => (
                      <li key={index} className="flex items-start">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                          {amenity.icon}
                        </div>
                        <span className="text-sm text-muted-foreground mt-1">{amenity.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Pricing</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Competitive hourly and daily rates available
                    </p>
                    <Button variant="link" className="px-0 h-auto p-0">
                      Contact for pricing details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
