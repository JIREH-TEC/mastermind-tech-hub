'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code2, Smartphone, Cloud, Database, Clock, Users, CheckCircle2, MessageCircle, PenTool, Layout, FileText, Palette } from 'lucide-react'

export default function CoursesPage() {
  const whatsappNumber = '2348101050032'

  const courses = [
    {
      id: 1,
      icon: <Code2 className="h-8 w-8 text-primary" />,
      title: 'Web App Development',
      description: 'Master modern web development technologies and build responsive, dynamic web applications.',
      duration: '12 weeks',
      whoFor: 'Beginners, students, and professionals looking to start a career in web development',
      skills: [
        'HTML, CSS, JavaScript (ES6+)',
        'React.js and Next.js',
        'TypeScript for type-safe development',
        'Node.js and Express.js backend',
        'Database design with SQL and NoSQL',
        'RESTful API development',
        'Version control with Git',
        'Deployment and cloud hosting',
      ],
    },
    {
      id: 2,
      icon: <Smartphone className="h-8 w-8 text-secondary" />,
      title: 'Mobile App Development',
      description: 'Learn to build cross-platform mobile applications for iOS and Android using modern frameworks.',
      duration: '10 weeks',
      whoFor: 'Developers and enthusiasts interested in creating mobile applications',
      skills: [
        'React Native fundamentals',
        'Flutter and Dart programming',
        'Mobile UI/UX design principles',
        'State management',
        'API integration',
        'Local storage and databases',
        'Push notifications',
        'App Store and Play Store deployment',
      ],
    },
    {
      id: 3,
      icon: <Cloud className="h-8 w-8 text-primary" />,
      title: 'Cloud Computing',
      description: 'Gain expertise in cloud infrastructure, deployment, and management on leading cloud platforms.',
      duration: '8 weeks',
      whoFor: 'IT professionals and developers looking to specialize in cloud technologies',
      skills: [
        'AWS core services (EC2, S3, RDS)',
        'Microsoft Azure fundamentals',
        'Google Cloud Platform basics',
        'Infrastructure as Code (Terraform)',
        'Containerization with Docker',
        'Kubernetes orchestration',
        'CI/CD pipelines',
        'Cloud security best practices',
      ],
    },
    {
      id: 4,
      icon: <Database className="h-8 w-8 text-secondary" />,
      title: 'Data Analysis',
      description: 'Learn to collect, clean, analyze, and visualize data to drive business decisions.',
      duration: '10 weeks',
      whoFor: 'Business analysts, marketers, and anyone interested in data-driven decision making',
      skills: [
        'Excel advanced functions',
        'SQL for data querying',
        'Python programming for data',
        'Pandas and NumPy libraries',
        'Data visualization with Matplotlib and Seaborn',
        'Statistical analysis',
        'Business intelligence tools',
        'Data storytelling',
      ],
    },
    {
      id: 5,
      icon: <Code2 className="h-8 w-8 text-primary" />,
      title: 'Computer Programming & Software Development',
      description: 'Comprehensive programming foundation covering multiple languages and software development principles.',
      duration: '14 weeks',
      whoFor: 'Complete beginners and those wanting to build strong programming fundamentals',
      skills: [
        'Python programming fundamentals',
        'Java for enterprise development',
        'C++ for system programming',
        'Object-oriented programming',
        'Algorithms and data structures',
        'Software design patterns',
        'Debugging and testing',
        'Software development lifecycle',
      ],
    },
    {
      id: 6,
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Grant Writing',
      description: 'Master the art of writing winning grant proposals for NGOs, nonprofits, and research projects.',
      duration: '8 weeks',
      whoFor: 'Nonprofit professionals, researchers, and individuals seeking funding for projects',
      skills: [
        'Understanding grant funding landscape',
        'Researching grant opportunities',
        'Crafting compelling narratives',
        'Developing project budgets',
        'Building partnerships and collaborations',
        'Grant compliance and reporting',
        'Proposal writing techniques',
        'Post-award grant management',
      ],
    },
    {
      id: 7,
      icon: <Layout className="h-8 w-8 text-secondary" />,
      title: 'UI/UX Design',
      description: 'Learn to create beautiful, user-centered digital experiences through design thinking and prototyping.',
      duration: '12 weeks',
      whoFor: 'Designers, developers, and anyone interested in creating user-friendly digital products',
      skills: [
        'Design thinking methodology',
        'User research and personas',
        'Wireframing and prototyping',
        'Figma and Adobe XD mastery',
        'Interaction design principles',
        'Usability testing',
        'Design systems and components',
        'Mobile-first responsive design',
      ],
    },
    {
      id: 8,
      icon: <PenTool className="h-8 w-8 text-primary" />,
      title: 'Copywriting',
      description: 'Master persuasive writing techniques to create compelling content that drives action and engagement.',
      duration: '10 weeks',
      whoFor: 'Marketers, content creators, and business owners looking to improve their writing skills',
      skills: [
        'Copywriting fundamentals',
        'Writing for different mediums (web, social, email)',
        'SEO and keyword optimization',
        'Brand voice and tone development',
        'A/B testing copy variations',
        'Call-to-action optimization',
        'Storytelling techniques',
        'Conversion rate optimization',
      ],
    },
    {
      id: 9,
      icon: <Palette className="h-8 w-8 text-secondary" />,
      title: 'Graphics Design',
      description: 'Create stunning visual content for print and digital media using industry-standard design tools.',
      duration: '12 weeks',
      whoFor: 'Creatives, marketers, and anyone passionate about visual communication',
      skills: [
        'Adobe Photoshop mastery',
        'Adobe Illustrator and vector graphics',
        'Typography and color theory',
        'Brand identity design',
        'Social media graphics',
        'Print design (brochures, flyers, business cards)',
        'Motion graphics basics',
        'Portfolio development',
      ],
    },
  ]

  const handleEnroll = (courseTitle: string) => {
    const message = `Hello Masterminds Tech Hub, I am interested in enrolling for the ${courseTitle} course. Please provide more information about the enrollment process.`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Courses
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive, industry-aligned training programs designed to equip you with
              in-demand skills for the tech industry. Each course combines theoretical knowledge
              with hands-on practical experience.
            </p>
            <Button
              size="lg"
              onClick={() => {
                const message = 'Hello Masterminds Tech Hub, I would like to inquire about your courses.'
                const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
                window.open(url, '_blank')
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat with Us on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      {course.icon}
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Who It's For */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Users className="h-4 w-4 mr-2 text-primary" />
                      Who This Course Is For
                    </h4>
                    <p className="text-sm text-muted-foreground">{course.whoFor}</p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold mb-3">Skills You Will Gain</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {course.skills.map((skill, index) => (
                        <li key={index} className="flex items-start text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Enroll Button */}
                  <Button
                    onClick={() => handleEnroll(course.title)}
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Enroll Now via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Take the first step towards your tech career. Contact us today to discuss your
              learning goals and find the perfect course for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => {
                  const message = 'Hello Masterminds Tech Hub, I would like to inquire about your courses.'
                  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
                  window.open(url, '_blank')
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
