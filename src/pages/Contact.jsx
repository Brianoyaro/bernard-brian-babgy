import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Globe,
  Calendar,
  Users,
  Briefcase,
  ExternalLink
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    timeline: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    'Software Development',
    'Cybersecurity',
    'Cloud & DevOps',
    'AI & Machine Learning',
    'Mobile Development',
    'Data Analytics',
    'IT Consultancy',
    'Other'
  ]

  const budgetRanges = [
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+',
    'Not sure yet'
  ]

  const timeframes = [
    'ASAP (Rush job)',
    '1-3 months',
    '3-6 months',
    '6-12 months',
    '12+ months',
    'Flexible'
  ]

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Office',
      content: [
        'Westlands Business District',
        'Nairobi, Kenya',
        'P.O. Box 12345-00100'
      ],
      action: 'Get Directions',
      actionLink: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: [
        '+254 700 000 000',
        '+254 711 111 111',
        'Available 24/7'
      ],
      action: 'Call Now',
      actionLink: 'tel:+254700000000'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: [
        'info@bbbafrica.com',
        'projects@bbbafrica.com',
        'support@bbbafrica.com'
      ],
      action: 'Send Email',
      actionLink: 'mailto:info@bbbafrica.com'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: [
        'Monday - Friday: 8:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 2:00 PM',
        'Sunday: Closed'
      ],
      action: 'Schedule Meeting',
      actionLink: '#'
    }
  ]

  const whatsappMessage = encodeURIComponent('Hello bbb Africa! I\'m interested in learning more about your technology solutions.')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-electric-blue/5 to-purple-600/5">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Thank You!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your message has been sent successfully. We'll get back to you within 24 hours.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSubmitted(false)}
            className="btn-primary"
          >
            Send Another Message
          </motion.button>
        </motion.div>
      </div>
    )
  }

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
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Ready to transform your business with innovative technology solutions? 
              Let's discuss your project and create something amazing together.
            </p>
            
            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={`https://wa.me/254700000000?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                WhatsApp Us
              </motion.a>
              <motion.a
                href="tel:+254700000000"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-electric-blue text-electric-blue font-semibold rounded-lg hover:bg-electric-blue hover:text-white transition-colors duration-300"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Directly
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Send us a message
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Company & Service */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Service Interested In *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Project Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>{range}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Project Timeline
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select timeframe</option>
                        {timeframes.map((timeframe) => (
                          <option key={timeframe} value={timeframe}>{timeframe}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-colors duration-200 resize-none"
                      placeholder="Tell us about your project requirements, goals, and any specific details..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full inline-flex items-center justify-center px-6 py-4 bg-electric-blue text-white font-semibold rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="space-y-8"
              >
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 group hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-electric-blue/10 dark:bg-electric-blue/20 rounded-xl flex items-center justify-center group-hover:bg-electric-blue group-hover:text-white transition-colors duration-300">
                          <Icon className="w-6 h-6 text-electric-blue group-hover:text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            {info.title}
                          </h3>
                          <div className="space-y-1 mb-4">
                            {info.content.map((line, i) => (
                              <p key={i} className="text-gray-600 dark:text-gray-400 text-sm">
                                {line}
                              </p>
                            ))}
                          </div>
                          <motion.a
                            href={info.actionLink}
                            target={info.actionLink.startsWith('http') ? '_blank' : '_self'}
                            rel={info.actionLink.startsWith('http') ? 'noopener noreferrer' : ''}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center text-electric-blue hover:text-blue-600 transition-colors duration-200 text-sm font-medium"
                          >
                            {info.action}
                            {info.actionLink.startsWith('http') ? (
                              <ExternalLink className="w-4 h-4 ml-1" />
                            ) : (
                              <ArrowRight className="w-4 h-4 ml-1" />
                            )}
                          </motion.a>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}

                {/* Additional Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="bg-gradient-electric rounded-2xl p-6 text-white"
                >
                  <h3 className="font-bold text-lg mb-3">Ready to Get Started?</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Schedule a free consultation to discuss your project requirements and get a custom quote.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-blue-100">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Free consultation call</span>
                    </div>
                    <div className="flex items-center text-sm text-blue-100">
                      <Users className="w-4 h-4 mr-2" />
                      <span>Meet our expert team</span>
                    </div>
                    <div className="flex items-center text-sm text-blue-100">
                      <Briefcase className="w-4 h-4 mr-2" />
                      <span>Custom project proposal</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-4 py-2 bg-white text-electric-blue font-medium rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    Schedule Call
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Find <span className="text-gradient">Our Office</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Located in the heart of Nairobi's business district, we're easily accessible 
              and always ready to welcome you for an in-person meeting.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Map Placeholder */}
            <div className="aspect-[16/9] bg-gradient-to-br from-electric-blue/10 to-purple-600/10 flex items-center justify-center relative">
              <div className="text-center">
                <Globe className="w-16 h-16 text-electric-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Interactive Map
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Westlands Business District, Nairobi
                </p>
                <motion.a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center btn-primary"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Get Directions
                </motion.a>
              </div>
              
              {/* Office Marker */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <div className="w-8 h-8 bg-electric-blue rounded-full flex items-center justify-center text-white animate-pulse">
                  <MapPin className="w-5 h-5" />
                </div>
              </motion.div>
            </div>

            {/* Office Details */}
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Westlands Business District<br />
                    Nairobi, Kenya<br />
                    P.O. Box 12345-00100
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Transport</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    5 min walk from Westlands Roundabout<br />
                    Plenty of parking available<br />
                    Public transport accessible
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Landmarks</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Near Sarit Centre Mall<br />
                    Opposite ABC Bank<br />
                    Next to Westlands Hotel
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact