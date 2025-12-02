import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Calendar, Users, Filter, Search, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const categories = ['All', 'Web Development', 'Mobile Development', 'Cybersecurity', 'AI/ML', 'Data Analytics', 'Cloud Solutions']

  const projects = [
    {
      id: 1,
      title: 'KenyaMart E-Commerce Platform',
      category: 'Web Development',
      description: 'Modern e-commerce solution with advanced inventory management, payment integration, and analytics dashboard for a leading Kenyan retailer.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      client: 'KenyaMart Ltd',
      duration: '4 months',
      year: 2024,
      status: 'Completed',
      results: ['300% increase in online sales', 'Reduced cart abandonment by 40%', '99.9% uptime achieved'],
      links: {
        demo: '#',
        github: '#',
        case_study: '#'
      },
      featured: true
    },
    {
      id: 2,
      title: 'African Bank Security System',
      category: 'Cybersecurity',
      description: 'Comprehensive security infrastructure including threat detection, incident response, and compliance monitoring for regional banking operations.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'SIEM', 'ML', 'AWS Security', 'ISO 27001'],
      client: 'African Bank',
      duration: '6 months',
      year: 2024,
      status: 'Completed',
      results: ['Zero security breaches', '60% faster threat detection', 'Full regulatory compliance'],
      links: {
        case_study: '#',
        demo: '#'
      },
      featured: true
    },
    {
      id: 3,
      title: 'Swift Logistics Management App',
      category: 'Mobile Development',
      description: 'Real-time tracking and management system with route optimization, customer notifications, and driver performance analytics.',
      image: '/api/placeholder/600/400',
      technologies: ['Flutter', 'Firebase', 'Google Maps API', 'ML Routing'],
      client: 'Swift Logistics',
      duration: '5 months',
      year: 2024,
      status: 'Completed',
      results: ['50% reduction in delivery time', '90% customer satisfaction', '40% operational cost savings'],
      links: {
        demo: '#',
        app_store: '#',
        play_store: '#'
      },
      featured: true
    },
    {
      id: 4,
      title: 'Manufacturing AI Analytics Dashboard',
      category: 'AI/ML',
      description: 'Intelligent business intelligence platform with predictive analytics, automated reporting, and real-time production monitoring.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Apache Kafka'],
      client: 'Manufacturing Corp',
      duration: '7 months',
      year: 2023,
      status: 'Completed',
      results: ['35% efficiency improvement', '25% cost reduction', 'Predictive maintenance implemented'],
      links: {
        demo: '#',
        case_study: '#'
      },
      featured: false
    },
    {
      id: 5,
      title: 'AgriTech Farm Management System',
      category: 'Web Development',
      description: 'Comprehensive platform connecting smallholder farmers with buyers, featuring crop planning, weather integration, and market analytics.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Django', 'PostgreSQL', 'Weather API', 'Stripe'],
      client: 'AgriTech Kenya',
      duration: '6 months',
      year: 2023,
      status: 'Completed',
      results: ['1000+ farmers onboarded', '40% income increase', 'Market access improved'],
      links: {
        demo: '#',
        case_study: '#'
      },
      featured: false
    },
    {
      id: 6,
      title: 'HealthCare Data Analytics Platform',
      category: 'Data Analytics',
      description: 'Advanced analytics platform for healthcare providers with patient outcome prediction, resource optimization, and compliance reporting.',
      image: '/api/placeholder/600/400',
      technologies: ['Power BI', 'Azure', 'Python', 'FHIR', 'Tableau'],
      client: 'Kenya Health Network',
      duration: '8 months',
      year: 2023,
      status: 'Completed',
      results: ['20% improved patient outcomes', 'Resource efficiency increased', 'Compliance achieved'],
      links: {
        demo: '#',
        case_study: '#'
      },
      featured: false
    },
    {
      id: 7,
      title: 'EduTech Learning Management System',
      category: 'Web Development',
      description: 'Modern LMS with interactive courses, progress tracking, virtual classrooms, and automated grading for educational institutions.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'WebRTC', 'Zoom API'],
      client: 'Kenya Education Board',
      duration: '5 months',
      year: 2023,
      status: 'Completed',
      results: ['10,000+ students enrolled', '95% course completion rate', 'Teacher efficiency improved'],
      links: {
        demo: '#',
        case_study: '#'
      },
      featured: false
    },
    {
      id: 8,
      title: 'FinTech Mobile Banking App',
      category: 'Mobile Development',
      description: 'Secure mobile banking application with biometric authentication, P2P transfers, bill payments, and financial planning tools.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'AWS', 'Blockchain', 'Biometric API', 'PCI DSS'],
      client: 'Digital Bank Kenya',
      duration: '9 months',
      year: 2022,
      status: 'Completed',
      results: ['500K+ active users', 'Zero fraud incidents', 'Award-winning UX'],
      links: {
        app_store: '#',
        play_store: '#',
        case_study: '#'
      },
      featured: false
    },
    {
      id: 9,
      title: 'Smart City IoT Platform',
      category: 'Cloud Solutions',
      description: 'IoT platform for smart city management including traffic monitoring, air quality sensors, and energy management systems.',
      image: '/api/placeholder/600/400',
      technologies: ['AWS IoT', 'React', 'Python', 'InfluxDB', 'Grafana'],
      client: 'Nairobi City County',
      duration: '12 months',
      year: 2022,
      status: 'Ongoing',
      results: ['Traffic reduced by 30%', 'Energy savings of 25%', 'Air quality monitoring'],
      links: {
        demo: '#',
        case_study: '#'
      },
      featured: false
    }
  ]

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <div>
      {/* Hero Section */}
      <section ref={ref} className="section-padding bg-gradient-to-br from-electric-blue/5 to-purple-600/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Our <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Explore our collection of successful projects that showcase our expertise 
              and the tangible impact we've created for our clients across Africa.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">100+</div>
                <div className="text-gray-600 dark:text-gray-400">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">50+</div>
                <div className="text-gray-600 dark:text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">15+</div>
                <div className="text-gray-600 dark:text-gray-400">Industries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">99%</div>
                <div className="text-gray-600 dark:text-gray-400">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Our most impactful projects that demonstrate our capabilities across different industries and technologies.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                className="card group hover:shadow-2xl"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-xl mb-6">
                  <div className="aspect-[16/10] bg-gradient-to-br from-electric-blue/20 to-purple-600/20 flex items-center justify-center">
                    <Calendar className="w-12 h-12 text-electric-blue/50" />
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-electric-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </div>
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 right-4 bg-gold-400 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-3">
                      {Object.entries(project.links).map(([key, url]) => (
                        <motion.a
                          key={key}
                          href={url}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-white text-gray-900 p-3 rounded-full hover:bg-electric-blue hover:text-white transition-colors duration-300"
                        >
                          {key === 'github' && <Github className="w-5 h-5" />}
                          {key !== 'github' && <ExternalLink className="w-5 h-5" />}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {project.client}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-electric-blue/10 text-electric-blue rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Key Results */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {project.results.slice(0, 2).map((result, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                          <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              All <span className="text-gradient">Projects</span>
            </h2>
          </motion.div>

          {/* Filters */}
          <div className="mb-12 space-y-6">
            {/* Search */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-electric-blue text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-electric-blue/10 hover:text-electric-blue'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="card group hover:shadow-xl"
                >
                  {/* Project Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-gray-400" />
                    </div>
                    
                    <div className="absolute top-3 left-3 bg-electric-blue/90 text-white px-2 py-1 rounded text-xs font-medium">
                      {project.category}
                    </div>

                    {/* Status Badge */}
                    <div className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                    }`}>
                      {project.status}
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300 mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{project.client}</span>
                      <span>{project.duration}</span>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-electric-blue/10 text-electric-blue rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No projects found</h3>
              <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center"
          >
            <div className="bg-gradient-electric rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Join the growing list of successful companies that have transformed their 
                business with our innovative technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-electric-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-electric-blue transition-colors duration-300"
                >
                  View Our Services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio