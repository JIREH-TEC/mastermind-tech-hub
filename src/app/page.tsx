import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  GraduationCap,
  Code2,
  Cloud,
  Database,
  Smartphone,
  Monitor,
  ArrowRight,
  CheckCircle2,
  Quote,
  Star,
  Layout,
  Palette,
  PenTool,
  FileText,
} from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: 'Expert Training',
      description: 'Learn from industry professionals with years of real-world experience.',
    },
    {
      icon: <Monitor className="h-8 w-8 text-secondary" />,
      title: 'Hands-On Learning',
      description: 'Practical, project-based training that prepares you for real challenges.',
    },
    {
      icon: <Cloud className="h-8 w-8 text-primary" />,
      title: 'Modern Curriculum',
      description: 'Up-to-date courses covering the latest technologies and industry trends.',
    },
    {
      icon: <Database className="h-8 w-8 text-secondary" />,
      title: 'Career Support',
      description: 'Job placement assistance and career guidance for all our graduates.',
    },
  ]

  const testimonials = [
    {
      name: 'Chinedu Okafor',
      role: 'Full Stack Developer',
      content: 'Masterminds Tech Hub transformed my career. The hands-on approach and industry-relevant curriculum prepared me for my current role as a software developer.',
      rating: 5,
    },
    {
      name: 'Adewale Johnson',
      role: 'Data Analyst',
      content: 'The data analysis program was comprehensive and practical. I landed a job within two months of completing my training. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Grace Adeyemi',
      role: 'Mobile App Developer',
      content: 'As a beginner, I was nervous about learning mobile development. The instructors were patient and supportive. Now I build apps professionally!',
      rating: 5,
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              {/* Large Logo */}
              <div className="mb-8 flex justify-center lg:justify-start">
                <img
                  src="/logo.png"
                  alt="Masterminds Tech Hub Logo"
                  width={150}
                  height={150}
                  className="rounded-2xl shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-shadow duration-300"
                />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                <span className="text-cyan-300">Launch Your</span>{' '}
                <span className="text-white">
                  Tech Career
                </span>{' '}
                <span className="text-cyan-300">Today</span>
              </h1>
              <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto lg:mx-0">
                Masterminds Tech Hub is your premier destination for comprehensive tech training,
                professional IT services, and dedicated freelancer workstations. Transform your skills
                and accelerate your career growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/courses">
                  <Button size="lg" className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold">
                    Explore Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/workstations">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-900 font-semibold"
                  >
                    Book a Workstation
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Decorative elements behind image */}
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-2xl blur-xl"></div>
                
                {/* Main image */}
                <img
                  src="/hero-image.png"
                  alt="Masterminds Tech Hub - Tech Training Institute"
                  className="relative w-full max-w-lg lg:max-w-xl rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                  style={{
                    filter: 'drop-shadow(0 20px 40px rgba(6, 182, 212, 0.3))'
                  }}
                />

                {/* Floating decorative elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Why Choose Masterminds Tech Hub?</h2>
            <p className="text-slate-200 max-w-2xl mx-auto">
              We provide the tools, knowledge, and support you need to succeed in the tech industry
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-cyan-400/50 transition-colors bg-slate-900/50 backdrop-blur">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Our Popular Courses</h2>
            <p className="text-slate-200 max-w-2xl mx-auto">
              Comprehensive training programs designed to equip you with in-demand skills
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 bg-slate-900/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                  <Code2 className="h-6 w-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Web App Development</CardTitle>
                <CardDescription className="text-slate-300">Master modern web technologies</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    React, Next.js, TypeScript
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    12 weeks training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Real-world projects
                  </li>
                </ul>
                <Link href="/courses">
                  <Button variant="link" className="mt-4 px-0 text-cyan-400 hover:text-cyan-300">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 bg-slate-900/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                  <Layout className="h-6 w-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">UI/UX Design</CardTitle>
                <CardDescription className="text-slate-300">Create user-centered experiences</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Figma & Adobe XD
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    12 weeks training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Portfolio development
                  </li>
                </ul>
                <Link href="/courses">
                  <Button variant="link" className="mt-4 px-0 text-cyan-400 hover:text-cyan-300">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 bg-slate-900/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                  <Palette className="h-6 w-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Graphics Design</CardTitle>
                <CardDescription className="text-slate-300">Visual content creation mastery</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Photoshop & Illustrator
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    12 weeks training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Print & digital media
                  </li>
                </ul>
                <Link href="/courses">
                  <Button variant="link" className="mt-4 px-0 text-cyan-400 hover:text-cyan-300">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 bg-slate-900/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                  <PenTool className="h-6 w-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Copywriting</CardTitle>
                <CardDescription className="text-slate-300">Persuasive writing techniques</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    SEO & content strategy
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    10 weeks training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2" />
                    Conversion optimization
                  </li>
                </ul>
                <Link href="/courses">
                  <Button variant="link" className="mt-4 px-0 text-cyan-400 hover:text-cyan-300">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-8">
            <Link href="/courses">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold">
                View All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">What Our Students Say</h2>
            <p className="text-slate-200 max-w-2xl mx-auto">
              Success stories from our graduates who have transformed their careers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 bg-slate-900/50 backdrop-blur">
                <CardHeader>
                  <Quote className="h-8 w-8 text-cyan-400/30 mb-2" />
                  <CardDescription className="text-base leading-relaxed text-slate-300">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary to-secondary text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ready to Start Your Tech Journey?
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Join hundreds of successful graduates who have transformed their careers with Masterminds Tech Hub
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Enroll Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-white/10 border-white/20 hover:bg-white/20 text-white hover:text-white"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
