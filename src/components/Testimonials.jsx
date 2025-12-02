import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, ChevronLeft, ChevronRight, Award, TrendingUp } from 'lucide-react'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mwangi',
      position: 'CEO',
      company: 'KenyaTech Solutions',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      content: 'bbb Africa transformed our entire digital infrastructure. Their expertise in cloud migration and security implementation helped us achieve 300% growth in online sales within just 6 months. The team is professional, innovative, and truly understands African business needs.',
      project: 'E-commerce Platform & Cloud Migration',
      results: '300% growth in online sales',
      industry: 'E-commerce'
    },
    {
      id: 2,
      name: 'David Kiprotich',
      position: 'CTO',
      company: 'Financial Trust Bank',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      content: 'The cybersecurity solutions provided by bbb Africa have been exceptional. We have experienced zero security breaches since implementation, and their 24/7 monitoring gives us complete peace of mind. Their team understands banking regulations perfectly.',
      project: 'Banking Security System',
      results: 'Zero security breaches',
      industry: 'Financial Services'
    },
    {
      id: 3,
      name: 'Grace Wanjiku',
      position: 'Operations Director',
      company: 'Swift Logistics Ltd',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      content: 'The logistics management app developed by bbb Africa revolutionized our operations. Real-time tracking and route optimization reduced our delivery times by 50% and increased customer satisfaction to 90%. Outstanding work!',
      project: 'Logistics Management Mobile App',
      results: '50% faster deliveries',
      industry: 'Logistics'
    },
    {
      id: 4,
      name: 'Michael Ochieng',
      position: 'Managing Director',
      company: 'Manufacturing Corp Kenya',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      content: 'The AI-powered analytics dashboard has completely transformed how we make business decisions. Predictive analytics helped us reduce operational costs by 25% and improve efficiency by 35%. The ROI has been incredible.',
      project: 'AI Analytics Dashboard',
      results: '25% cost reduction',
      industry: 'Manufacturing'
    },
    {
      id: 5,
      name: 'Fatuma Hassan',
      position: 'Founder',
      company: 'AgriTech Kenya',
      avatar: '/api/placeholder/80/80',
      rating: 5,
      content: 'bbb Africa developed our farm management system that connects smallholder farmers with buyers. The platform has onboarded over 1000 farmers and increased their income by an average of 40%. Truly impactful technology.',
      project: 'AgriTech Platform',
      results: '1000+ farmers onboarded',
      industry: 'Agriculture'
    }
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlaying, testimonials.length])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setIsAutoPlaying(false)
    setCurrentSlide(index)
  }

  const currentTestimonial = testimonials[currentSlide]

  return (
    <section ref={ref} className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Don't just take our word for it. Hear from the business leaders who have experienced 
            the transformative impact of our technology solutions.
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-purple-600/5 rounded-3xl"></div>
          
          {/* Main Content Card */}
          <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 overflow-hidden">
            {/* Quote Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.6, duration: 0.8, type: "spring" }}
              className="absolute top-8 right-8 w-16 h-16 bg-electric-blue/10 rounded-full flex items-center justify-center"
            >
              <Quote className="w-8 h-8 text-electric-blue" />
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Client Info */}
              <div className="lg:order-1 text-center lg:text-left">
                <motion.div
                  key={currentSlide}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  {/* Avatar Placeholder */}
                  <div className="w-20 h-20 bg-gradient-electric rounded-full mx-auto lg:mx-0 flex items-center justify-center text-white font-bold text-xl">
                    {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>

                  {/* Client Details */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {currentTestimonial.name}
                    </h3>
                    <p className="text-electric-blue font-medium">
                      {currentTestimonial.position}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {currentTestimonial.company}
                    </p>
                  </div>

                  {/* Industry & Project */}
                  <div className="space-y-2">
                    <div className="inline-flex items-center bg-electric-blue/10 text-electric-blue px-3 py-1 rounded-full text-sm">
                      {currentTestimonial.industry}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Project: {currentTestimonial.project}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-center lg:justify-start space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 fill-gold-400 text-gold-400" 
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Testimonial Content */}
              <div className="lg:col-span-2 lg:order-2">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 italic">
                    "{currentTestimonial.content}"
                  </blockquote>

                  {/* Results Highlight */}
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-800 dark:text-green-400">Key Result</span>
                    </div>
                    <p className="text-green-700 dark:text-green-300 font-medium">
                      {currentTestimonial.results}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="w-12 h-12 bg-electric-blue text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Slide Indicators */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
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
              className="w-12 h-12 bg-electric-blue text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Auto-play Indicator */}
          {isAutoPlaying && (
            <div className="absolute bottom-4 right-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <div className="w-2 h-2 bg-electric-blue rounded-full animate-pulse"></div>
                <span>Auto-playing</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-200 dark:border-gray-800"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1, type: "spring", stiffness: 200 }}
              className="text-3xl font-bold text-gradient mb-2"
            >
              100%
            </motion.div>
            <div className="text-gray-600 dark:text-gray-400">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1.1, type: "spring", stiffness: 200 }}
              className="text-3xl font-bold text-gradient mb-2"
            >
              4.9/5
            </motion.div>
            <div className="text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
              className="text-3xl font-bold text-gradient mb-2"
            >
              50+
            </motion.div>
            <div className="text-gray-600 dark:text-gray-400">Happy Clients</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials