'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  Search,
  LogOut,
  RefreshCw,
  Shield,
} from 'lucide-react'
import { toast } from 'sonner'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: string
  createdAt: string
}

interface Course {
  id: string
  title: string
  description: string
  duration: string
  whoFor: string
  skills: string
  isActive: boolean
}

interface Booking {
  id: string
  name: string
  email: string
  phone: string
  date: string
  timeSlot: string
  seats: number
  status: string
  message?: string
}

interface Contact {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  isRead: boolean
  createdAt: string
}

export default function AdminDashboardPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Check if user is logged in and is admin
    const userData = localStorage.getItem('user')
    if (!userData) {
      window.location.href = '/admin'
      return
    }

    const user = JSON.parse(userData)
    if (user.role !== 'ADMIN') {
      toast.error('Access denied. Admin access required.')
      window.location.href = '/'
      return
    }

    setCurrentUser(user)
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch all data in parallel
      const [usersRes, coursesRes, bookingsRes, contactsRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/courses'),
        fetch('/api/admin/bookings'),
        fetch('/api/admin/contacts'),
      ])

      if (usersRes.ok) setUsers(await usersRes.json())
      if (coursesRes.ok) setCourses(await coursesRes.json())
      if (bookingsRes.ok) setBookings(await bookingsRes.json())
      if (contactsRes.ok) setContacts(await contactsRes.json())
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load data')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    toast.success('Logged out successfully')
    window.location.href = '/'
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return

    try {
      const response = await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' })
      if (response.ok) {
        toast.success('User deleted successfully')
        setUsers(users.filter((u) => u.id !== userId))
      } else {
        throw new Error('Failed to delete user')
      }
    } catch (error) {
      toast.error('Failed to delete user')
    }
  }

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return

    try {
      const response = await fetch(`/api/admin/courses/${courseId}`, { method: 'DELETE' })
      if (response.ok) {
        toast.success('Course deleted successfully')
        setCourses(courses.filter((c) => c.id !== courseId))
      } else {
        throw new Error('Failed to delete course')
      }
    } catch (error) {
      toast.error('Failed to delete course')
    }
  }

  const handleUpdateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (response.ok) {
        toast.success('Booking status updated')
        setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status } : b)))
      }
    } catch (error) {
      toast.error('Failed to update booking')
    }
  }

  const handleMarkContactAsRead = async (contactId: string) => {
    try {
      const response = await fetch(`/api/admin/contacts/${contactId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: true }),
      })
      if (response.ok) {
        setContacts(contacts.map((c) => (c.id === contactId ? { ...c, isRead: true } : c)))
      }
    } catch (error) {
      toast.error('Failed to mark as read')
    }
  }

  if (!currentUser) return null

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold flex items-center">
                <Shield className="h-8 w-8 mr-3 text-primary" />
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground">Manage your platform efficiently</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={fetchData}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="contacts">Messages</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Total Users</CardDescription>
                    <CardTitle className="text-3xl">{users.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Total Courses</CardDescription>
                    <CardTitle className="text-3xl">{courses.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Bookings</CardDescription>
                    <CardTitle className="text-3xl">{bookings.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Unread Messages</CardDescription>
                    <CardTitle className="text-3xl">
                      {contacts.filter((c) => !c.isRead).length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-4">
              <div className="flex justify-between items-center">
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-sm"
                />
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </div>
              <Card className="border-2">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="p-4 font-semibold">Name</th>
                          <th className="p-4 font-semibold">Email</th>
                          <th className="p-4 font-semibold">Role</th>
                          <th className="p-4 font-semibold">Joined</th>
                          <th className="p-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="border-b">
                            <td className="p-4">{user.name}</td>
                            <td className="p-4">{user.email}</td>
                            <td className="p-4">
                              <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                                {user.role}
                              </Badge>
                            </td>
                            <td className="p-4">
                              {new Date(user.createdAt).toLocaleDateString()}
                            </td>
                            <td className="p-4">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Courses Tab */}
            <TabsContent value="courses" className="space-y-4">
              <div className="flex justify-between items-center">
                <Input
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-sm"
                />
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Course
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCourses.map((course) => (
                  <Card key={course.id} className="border-2">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <Badge variant={course.isActive ? 'default' : 'secondary'}>
                          {course.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <CardDescription className="line-clamp-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-muted-foreground mb-4">
                        <p>
                          <strong>Duration:</strong> {course.duration}
                        </p>
                        <p>
                          <strong>Target:</strong> {course.whoFor}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteCourse(course.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="space-y-4">
              <Card className="border-2">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="p-4 font-semibold">Name</th>
                          <th className="p-4 font-semibold">Date</th>
                          <th className="p-4 font-semibold">Time</th>
                          <th className="p-4 font-semibold">Seats</th>
                          <th className="p-4 font-semibold">Status</th>
                          <th className="p-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking) => (
                          <tr key={booking.id} className="border-b">
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{booking.name}</p>
                                <p className="text-sm text-muted-foreground">{booking.email}</p>
                              </div>
                            </td>
                            <td className="p-4">{booking.date}</td>
                            <td className="p-4">{booking.timeSlot}</td>
                            <td className="p-4">{booking.seats}</td>
                            <td className="p-4">
                              <Badge
                                variant={
                                  booking.status === 'confirmed'
                                    ? 'default'
                                    : booking.status === 'cancelled'
                                    ? 'destructive'
                                    : 'secondary'
                                }
                              >
                                {booking.status}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <select
                                value={booking.status}
                                onChange={(e) =>
                                  handleUpdateBookingStatus(booking.id, e.target.value)
                                }
                                className="rounded border p-1 text-sm"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contacts Tab */}
            <TabsContent value="contacts" className="space-y-4">
              <Card className="border-2">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr className="text-left">
                          <th className="p-4 font-semibold">Name</th>
                          <th className="p-4 font-semibold">Subject</th>
                          <th className="p-4 font-semibold">Message</th>
                          <th className="p-4 font-semibold">Date</th>
                          <th className="p-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {contacts.map((contact) => (
                          <tr
                            key={contact.id}
                            className={`border-b ${!contact.isRead ? 'bg-muted/50' : ''}`}
                          >
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{contact.name}</p>
                                <p className="text-sm text-muted-foreground">{contact.email}</p>
                                <p className="text-sm text-muted-foreground">{contact.phone}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <p className="font-medium">{contact.subject}</p>
                              {!contact.isRead && (
                                <Badge variant="default" className="mt-1">
                                  New
                                </Badge>
                              )}
                            </td>
                            <td className="p-4 max-w-md">
                              <p className="line-clamp-2 text-sm">{contact.message}</p>
                            </td>
                            <td className="p-4">
                              {new Date(contact.createdAt).toLocaleDateString()}
                            </td>
                            <td className="p-4">
                              {!contact.isRead && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleMarkContactAsRead(contact.id)}
                                >
                                  Mark as Read
                                </Button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
