import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Target, Eye, Heart, Users, Zap, Shield } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Innovation',
      description: 'We stay at the forefront of technology, continuously updating our curriculum to reflect the latest industry trends and best practices.',
    },
    {
      icon: <Shield className="h-8 w-8 text-secondary" />,
      title: 'Integrity',
      description: 'We maintain the highest standards of honesty and professionalism in all our interactions with students, partners, and the community.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Collaboration',
      description: 'We foster a supportive learning environment where students work together, share knowledge, and grow as a community.',
    },
    {
      icon: <Heart className="h-8 w-8 text-secondary" />,
      title: 'Excellence',
      description: 'We are committed to delivering exceptional training and services that exceed expectations and produce measurable results.',
    },
  ]

  const whoItsFor = [
    {
      title: 'Students & Beginners',
      description: 'Start your tech journey with our foundational courses designed to build strong fundamentals and practical skills.',
      color: 'from-primary to-primary/70',
    },
    {
      title: 'Professionals',
      description: 'Upskill and advance your career with specialized training in cutting-edge technologies and industry best practices.',
      color: 'from-secondary to-secondary/70',
    },
    {
      title: 'Kids & Teenagers',
      description: 'Introduce young minds to technology through age-appropriate coding and digital literacy programs.',
      color: 'from-primary to-secondary',
    },
    {
      title: 'Freelancers',
      description: 'Access professional workstations, reliable internet, and a productive environment to grow your freelance business.',
      color: 'from-secondary to-primary',
    },
    {
      title: 'Businesses',
      description: 'Partner with us for IT consulting, networking services, CBT center setup, and corporate training solutions.',
      color: 'from-primary/80 to-secondary/80',
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-cyan-300">About</span>{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-white">
                Masterminds Tech Hub
              </span>
            </h1>
            <p className="text-xl text-slate-200">
              Empowering individuals and businesses with cutting-edge technology training and IT
              services since our establishment. We are committed to bridging the gap between
              education and industry requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* Mission */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To provide world-class technology training and IT services that empower individuals
                  to launch successful tech careers and enable businesses to leverage technology for
                  growth and innovation. We are dedicated to creating practical, hands-on learning
                  experiences that directly translate to real-world success.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-2 border-secondary/20">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading technology training institute and IT services provider in
                  Nigeria, recognized for excellence in education, innovation in service delivery,
                  and commitment to student success. We aspire to create a tech ecosystem where
                  talent is nurtured, ideas flourish, and careers thrive.
                </p>
              </CardContent>
            </Card>

            {/* Core Values */}
            <Card className="border-2">
              <CardHeader>
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Core Values</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {values.map((value, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>
                        <strong className="text-foreground">{value.title}:</strong> {value.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Values Detail */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Masterminds Tech Hub
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mx-auto mb-4">{value.icon}</div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Who Is Masterminds Tech Hub For?</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              We cater to diverse groups, each with unique needs and goals. Discover how we can help
              you achieve your objectives.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoItsFor.map((item, index) => (
              <Card key={index} className="border-2 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Approach to Training</h2>
              <p className="text-muted-foreground">
                What sets us apart from other training institutes
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Hands-On Learning</h3>
                  <p className="text-muted-foreground">
                    We believe in learning by doing. Our courses emphasize practical projects,
                    real-world scenarios, and interactive exercises that build actual skills you can
                    apply immediately.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-secondary">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Industry-Relevant Curriculum</h3>
                  <p className="text-muted-foreground">
                    Our curriculum is developed in consultation with industry experts to ensure you
                    learn the skills that employers are actively seeking. We regularly update our
                    content to keep pace with technological advancements.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Experienced Instructors</h3>
                  <p className="text-muted-foreground">
                    Learn from professionals who have years of industry experience. Our instructors
                    bring real-world insights and practical knowledge to every session, providing
                    guidance that goes beyond textbooks.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-secondary">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Career Support</h3>
                  <p className="text-muted-foreground">
                    Our support doesn't end with course completion. We offer career guidance, resume
                    reviews, interview preparation, and job placement assistance to help you land
                    your dream role in tech.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">5</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Flexible Learning Options</h3>
                  <p className="text-muted-foreground">
                    Whether you prefer in-person classes, online sessions, or a hybrid approach, we
                    offer flexible learning schedules to accommodate students, working professionals,
                    and busy individuals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
