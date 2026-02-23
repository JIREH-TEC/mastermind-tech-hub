import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  GraduationCap,
  Server,
  Network,
  ClipboardCheck,
  BarChart3,
  Monitor,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

export default function ServicesPage() {
  const services = [
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: 'Tech Training Programs',
      description: 'Comprehensive technology training designed to equip individuals with in-demand skills for the modern workforce.',
      features: [
        'Hands-on practical training',
        'Industry-experienced instructors',
        'Project-based learning approach',
        'Career guidance and placement support',
        'Flexible learning schedules',
        'Certificate of completion',
      ],
    },
    {
      icon: <ClipboardCheck className="h-10 w-10 text-secondary" />,
      title: 'CBT Center Setup',
      description: 'Professional Computer-Based Test center setup and management for educational institutions and examination bodies.',
      features: [
        'State-of-the-art computer systems',
        'Reliable network infrastructure',
        'Secure examination environment',
        'Technical support and maintenance',
        'Proctoring solutions',
        'Backup and recovery systems',
      ],
    },
    {
      icon: <Network className="h-10 w-10 text-primary" />,
      title: 'Networking Services',
      description: 'Complete networking solutions for businesses and organizations of all sizes.',
      features: [
        'Network design and implementation',
        'LAN/WAN setup and configuration',
        'Wireless network solutions',
        'Network security implementation',
        'Network monitoring and maintenance',
        'Troubleshooting and support',
      ],
    },
    {
      icon: <Server className="h-10 w-10 text-secondary" />,
      title: 'IT Consulting',
      description: 'Expert IT consulting services to help organizations leverage technology for business growth.',
      features: [
        'IT infrastructure assessment',
        'Technology roadmap development',
        'Digital transformation strategy',
        'Cloud migration planning',
        'Security auditing and compliance',
        'Vendor management and procurement',
      ],
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-primary" />,
      title: 'Data Analysis Services',
      description: 'Professional data analysis and business intelligence services to drive data-informed decision making.',
      features: [
        'Data collection and cleaning',
        'Statistical analysis and modeling',
        'Data visualization and reporting',
        'Predictive analytics',
        'Business intelligence dashboards',
        'Custom data solutions',
      ],
    },
    {
      icon: <Monitor className="h-10 w-10 text-secondary" />,
      title: 'Freelancer Workstations',
      description: 'Professional workstation facilities equipped with modern technology and reliable infrastructure.',
      features: [
        'High-performance computers',
        'High-speed internet connectivity',
        'Comfortable working environment',
        'Power backup solutions',
        'Printing and scanning facilities',
        'Flexible booking options',
      ],
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive technology solutions tailored to meet the diverse needs of students,
              professionals, businesses, and organizations. We deliver excellence in every service
              we provide.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all hover:shadow-lg h-full"
              >
                <CardHeader>
                  <div className="h-20 w-20 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Masterminds Tech Hub?</h2>
              <p className="text-muted-foreground">
                We are committed to delivering exceptional value through our services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Professional Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Our team consists of certified professionals with extensive industry experience,
                    ensuring the highest standards of service delivery.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-secondary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Customized Solutions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    We understand that every client is unique. We tailor our services to meet your
                    specific requirements and business objectives.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-secondary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Reliable Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Our dedicated support team is always available to assist you, ensuring minimal
                    downtime and maximum productivity.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Competitive Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    We offer flexible pricing models that provide excellent value for money without
                    compromising on quality.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary to-secondary text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Contact us today to discuss how our services can meet your needs and help you achieve
                your goals.
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
