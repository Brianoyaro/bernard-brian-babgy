import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { 
  Code, 
  Shield, 
  Server, 
  Brain, 
  Smartphone, 
  Database,
  Cloud,
  Settings,
  ArrowRight,
  CheckCircle,
  Users,
  Trophy,
  Clock
} from 'lucide-react'

const Services = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [servicesRef, servicesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [processRef, processInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom web and mobile applications built with modern technologies, scalable architecture, and best development practices.',
      features: [
        'Full-stack web development',
        'Progressive Web Apps (PWAs)',
        'API development & integration',
        'Legacy system modernization',
        'Code review & optimization',
        'Agile development methodology'
      ],
      technologies: ['React', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB'],
      pricing: 'Starting from $5,000',
      timeline: '4-12 weeks',
      color: 'blue'
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets, ensure compliance, and maintain business continuity.',
      features: [
        'Security assessments & audits',
        'Penetration testing',
        'Incident response planning',
        'Compliance consulting',
        '24/7 security monitoring',
        'Security training programs'
      ],
      technologies: ['SIEM', 'Firewall Management', 'Vulnerability Scanners', 'Threat Intelligence', 'ISO 27001', 'GDPR'],
      pricing: 'Starting from $3,000',
      timeline: '2-8 weeks',
      color: 'red'
    },
    {
      icon: Server,
      title: 'Cloud & DevOps',
      description: 'Scalable cloud infrastructure and automated deployment pipelines for efficient, reliable, and cost-effective operations.',
      features: [
        'Cloud migration strategy',
        'Infrastructure as Code (IaC)',
        'CI/CD pipeline setup',
        'Container orchestration',
        'Monitoring & logging',
        'Cost optimization'
      ],
      technologies: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
      pricing: 'Starting from $4,000',
      timeline: '3-10 weeks',
      color: 'green'
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions that leverage artificial intelligence and machine learning to automate processes and gain insights.',
      features: [
        'Predictive analytics',
        'Natural language processing',
        'Computer vision applications',
        'Recommendation systems',
        'Chatbots & virtual assistants',
        'Data mining & analysis'
      ],
      technologies: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenAI', 'Hugging Face', 'Apache Spark'],
      pricing: 'Starting from $8,000',
      timeline: '6-16 weeks',
      color: 'purple'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android.',
      features: [
        'Native iOS & Android apps',
        'Cross-platform development',
        'UI/UX design & prototyping',
        'App store optimization',
        'Push notifications',
        'Offline functionality'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'App Store Connect'],
      pricing: 'Starting from $6,000',
      timeline: '5-14 weeks',
      color: 'pink'
    },
    {
      icon: Database,
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights with advanced analytics, visualization, and business intelligence solutions.',
      features: [
        'Data warehouse design',
        'ETL/ELT pipelines',
        'Interactive dashboards',
        'Real-time reporting',
        'Data governance',
        'Performance analytics'
      ],
      technologies: ['Power BI', 'Tableau', 'Apache Airflow', 'dbt', 'Snowflake', 'BigQuery'],
      pricing: 'Starting from $4,500',
      timeline: '3-12 weeks',
      color: 'orange'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your business goals, requirements, and constraints to create a detailed project roadmap.',
      icon: Users,
      timeline: '1-2 weeks'
    },
    {
      step: '02',
      title: 'Design & Architecture',
      description: 'Our experts design the solution architecture, user experience, and technical specifications for optimal performance.',
      icon: Settings,
      timeline: '1-3 weeks'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Agile development with continuous testing, code reviews, and regular client feedback throughout the process.',
      icon: Code,
      timeline: '2-12 weeks'
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description: 'Seamless deployment to production with comprehensive training, documentation, and ongoing support.',
      icon: Cloud,
      timeline: 'Ongoing'
    }
  ]

  const colorClasses = {
    blue: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
    red: 'text-red-600 bg-red-100 dark:bg-red-900/20',
    green: 'text-green-600 bg-green-100 dark:bg-green-900/20',
    purple: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20',
    pink: 'text-pink-600 bg-pink-100 dark:bg-pink-900/20',
    orange: 'text-orange-600 bg-orange-100 dark:bg-orange-900/20'
  }

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="section-padding bg-gradient-to-br from-electric-blue/5 to-purple-600/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Comprehensive technology solutions designed to accelerate your digital transformation 
              and drive sustainable business growth.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                Get Free Consultation
              </Link>
              <Link to="/portfolio" className="btn-outline">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              What We <span className="text-gradient">Offer</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              From concept to deployment, we provide end-to-end technology solutions 
              tailored to your specific business needs and objectives.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="card group hover:shadow-2xl"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-14 h-14 rounded-xl ${colorClasses[service.color]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300">
                          {service.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{service.timeline}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Trophy className="w-4 h-4" />
                            <span>{service.pricing}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">What's Included:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies We Use:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs bg-electric-blue/10 text-electric-blue rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Link
                      to="/contact"
                      className="inline-flex items-center text-electric-blue font-medium hover:text-blue-600 transition-colors duration-300 group"
                    >
                      Get Started with {service.title}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={processRef} className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              A proven methodology that ensures successful project delivery from start to finish.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  animate={processInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative text-center"
                >
                  {/* Step Number */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-electric-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                      {step.step}
                    </div>
                    <div className="w-12 h-12 bg-electric-blue/10 rounded-xl flex items-center justify-center mx-auto">
                      <Icon className="w-6 h-6 text-electric-blue" />
                    </div>
                    
                    {/* Connecting Line */}
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-electric-blue to-transparent transform translate-x-4"></div>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-3 text-sm">
                    {step.description}
                  </p>
                  <div className="text-xs text-electric-blue font-medium">
                    {step.timeline}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center"
          >
            <div className="bg-gradient-electric rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Let's discuss your project requirements and create a custom solution 
                that drives real business results. Get started with a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-electric-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300"
                >
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-electric-blue transition-colors duration-300"
                >
                  View Our Portfolio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services