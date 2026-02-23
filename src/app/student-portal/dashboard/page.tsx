'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  GraduationCap,
  BookOpen,
  Bell,
  User,
  LogOut,
  Settings,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { toast } from 'sonner'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: string
}

interface Enrollment {
  id: string
  status: string
  enrolledAt: string
  course: {
    id: string
    title: string
    description: string
    duration: string
  }
}

export default function StudentDashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [announcements] = useState([
    {
      id: 1,
      title: 'New Cloud Computing Course Starting Soon',
      message: 'Enrollment is now open for our upcoming Cloud Computing program starting next month.',
      date: '2024-01-15',
      type: 'info',
    },
    {
      id: 2,
      title: 'Maintenance Scheduled',
      message: 'The portal will be temporarily unavailable this weekend for maintenance.',
      date: '2024-01-14',
      type: 'warning',
    },
  ])

  const fetchEnrollments = async (userId: string) => {
    try {
      const response = await fetch(`/api/student/enrollments?userId=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setEnrollments(data)
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    }
  }

  useEffect(() => {
    // Set mounted state to avoid hydration mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)

    // Check if user is logged in
    const userData = localStorage.getItem('user')
    if (!userData) {
      window.location.href = '/student-portal'
      return
    }

    const currentUser = JSON.parse(userData)
    setUser(currentUser)

    // Fetch enrollments
    fetchEnrollments(currentUser.id)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    toast.success('Logged out successfully')
    window.location.href = '/'
  }

  if (!mounted || !user) {
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500'
      case 'completed':
        return 'bg-blue-500'
      default:
        return 'bg-yellow-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4" />
      case 'completed':
        return <CheckCircle2 className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
              <p className="text-muted-foreground">Here's what's happening with your courses</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  Back to Home
                </Button>
              </Link>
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Total Enrollments</CardDescription>
                    <CardTitle className="text-3xl">{enrollments.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>In Progress</CardDescription>
                    <CardTitle className="text-3xl">
                      {enrollments.filter((e) => e.status === 'approved').length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader className="pb-3">
                    <CardDescription>Completed</CardDescription>
                    <CardTitle className="text-3xl">
                      {enrollments.filter((e) => e.status === 'completed').length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </div>

              {/* Enrolled Courses */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">My Courses</CardTitle>
                  <CardDescription>Track your enrolled courses and progress</CardDescription>
                </CardHeader>
                <CardContent>
                  {enrollments.length === 0 ? (
                    <div className="text-center py-12">
                      <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        You haven't enrolled in any courses yet
                      </p>
                      <Link href="/courses">
                        <Button>Browse Courses</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {enrollments.map((enrollment) => (
                        <Card key={enrollment.id} className="border">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold mb-1">{enrollment.course.title}</h4>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {enrollment.course.description}
                                </p>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Clock className="h-4 w-4" />
                                  <span>{enrollment.course.duration}</span>
                                </div>
                              </div>
                              <Badge
                                className={`flex items-center gap-1 ${getStatusColor(enrollment.status)}`}
                              >
                                {getStatusIcon(enrollment.status)}
                                {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                        {user.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{user.name}</h4>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <User className="h-4 w-4 mr-2" />
                      {user.role.toUpperCase()}
                    </div>
                    {user.phone && (
                      <div className="flex items-center text-muted-foreground">
                        <Bell className="h-4 w-4 mr-2" />
                        {user.phone}
                      </div>
                    )}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Announcements */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Announcements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {announcements.map((announcement) => (
                      <div key={announcement.id} className="border-l-2 border-primary pl-3">
                        <h4 className="font-semibold text-sm mb-1">{announcement.title}</h4>
                        <p className="text-xs text-muted-foreground mb-1">{announcement.message}</p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(announcement.date).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Links</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Link href="/courses" className="block">
                      <Button variant="ghost" className="w-full justify-start">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Browse Courses
                      </Button>
                    </Link>
                    <Link href="/contact" className="block">
                      <Button variant="ghost" className="w-full justify-start">
                        <Bell className="h-4 w-4 mr-2" />
                        Contact Support
                      </Button>
                    </Link>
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
