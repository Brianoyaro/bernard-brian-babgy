import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight, ExternalLink, Github, Calendar } from 'lucide-react'

const FeaturedProjects = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'A modern e-commerce solution for a leading Kenyan retailer with advanced inventory management, payment integration, and analytics dashboard.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      duration: '4 months',
      client: 'KenyaMart Ltd',
      results: ['300% increase in online sales', 'Reduced cart abandonment by 40%', '99.9% uptime'],
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      id: 2,
      title: 'Banking Security System',
      category: 'Cybersecurity',
      description: 'Comprehensive security infrastructure for a regional bank including threat detection, incident response, and compliance monitoring.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'ML', 'SIEM', 'AWS'],
      duration: '6 months',
      client: 'African Bank',
      results: ['Zero security breaches', '60% faster threat detection', 'Full regulatory compliance'],
      links: {
        demo: '#',
        case_study: '#'
      }
    },
    {
      id: 3,
      title: 'Logistics Management App',
      category: 'Mobile Development',
      description: 'Real-time tracking and management system for logistics companies with route optimization and customer notifications.',
      image: '/api/placeholder/600/400',
      technologies: ['Flutter', 'Firebase', 'Google Maps', 'ML'],
      duration: '5 months',
      client: 'Swift Logistics',
      results: ['50% reduction in delivery time', '90% customer satisfaction', '40% cost savings'],
      links: {
        demo: '#',
        app_store: '#'
      }
    },
    {
      id: 4,
      title: 'AI Analytics Dashboard',
      category: 'AI & Machine Learning',
      description: 'Intelligent business intelligence platform with predictive analytics and automated reporting for manufacturing companies.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      duration: '7 months',
      client: 'Manufacturing Corp',
      results: ['Improved efficiency by 35%', 'Reduced costs by 25%', 'Better decision making'],
      links: {
        demo: '#',
        case_study: '#'
      }
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const currentProject = projects[currentSlide]

  return (
    <section ref={ref} className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Explore some of our most impactful projects that showcase our expertise 
            and the tangible results we deliver for our clients.
          </p>
        </motion.div>

        {/* Project Slider */}
        <div className="relative">
          {/* Main Project Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Project Image */}
              <div className="relative group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                >
                  {/* Placeholder Image */}
                  <div className="aspect-[4/3] bg-gradient-to-br from-electric-blue/20 to-purple-600/20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-electric-blue/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-electric-blue" />
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">Project Screenshot</p>
                    </div>
                  </div>
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      {currentProject.links.demo && (
                        <motion.a
                          href={currentProject.links.demo}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-white text-gray-900 p-3 rounded-full hover:bg-electric-blue hover:text-white transition-colors duration-300"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                      )}
                      {currentProject.links.github && (
                        <motion.a
                          href={currentProject.links.github}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-white text-gray-900 p-3 rounded-full hover:bg-electric-blue hover:text-white transition-colors duration-300"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-electric-blue text-white px-4 py-2 rounded-full text-sm font-medium">
                  {currentProject.category}
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-6">
                {/* Title and Meta */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                    {currentProject.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>Client: {currentProject.client}</span>
                    <span>•</span>
                    <span>Duration: {currentProject.duration}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  {currentProject.description}
                </p>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-electric-blue/10 text-electric-blue rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Results</h4>
                  <ul className="space-y-2">
                    {currentProject.results.map((result, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="flex items-center text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-2 h-2 bg-electric-blue rounded-full mr-3"></div>
                        {result}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  {Object.entries(currentProject.links).map(([key, url]) => (
                    <motion.a
                      key={key}
                      href={url}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary"
                    >
                      {key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-12">
            {/* Previous Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Indicators */}
            <div className="flex space-x-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-electric-blue w-8' 
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-electric-blue/50'
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="/portfolio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center btn-primary"
          >
            View All Projects
            <ExternalLink className="w-5 h-5 ml-2" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProjects