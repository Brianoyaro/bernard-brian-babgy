import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Zap, Users, Award, CheckCircle, TrendingUp } from 'lucide-react'

const WhyChooseUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security protocols and compliance standards to protect your sensitive data and business operations.',
      benefits: ['ISO 27001 Certified', 'End-to-end Encryption', '24/7 Monitoring']
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Innovation',
      description: 'We leverage the latest technologies and methodologies to deliver solutions that future-proof your business.',
      benefits: ['Latest Tech Stack', 'AI Integration', 'Scalable Architecture']
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our seasoned professionals bring years of experience and deep expertise in their respective domains.',
      benefits: ['Certified Engineers', 'Industry Veterans', 'Continuous Training']
    },
    {
      icon: Award,
      title: 'Proven Excellence',
      description: 'Track record of successful project delivery with measurable results and satisfied clients across industries.',
      benefits: ['99% Success Rate', '50+ Projects', '100% Client Satisfaction']
    }
  ]

  const stats = [
    { icon: CheckCircle, number: '100+', label: 'Projects Completed', color: 'text-green-500' },
    { icon: Users, number: '50+', label: 'Happy Clients', color: 'text-blue-500' },
    { icon: TrendingUp, number: '5+', label: 'Years Experience', color: 'text-purple-500' },
    { icon: Award, number: '15+', label: 'Industry Awards', color: 'text-gold-500' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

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
            Why Choose <span className="text-gradient">bbb Africa</span>?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            We combine technical excellence with African innovation to deliver 
            world-class solutions that drive real business results.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Column - Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group"
                >
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-12 h-12 bg-electric-blue/10 dark:bg-electric-blue/20 rounded-xl flex items-center justify-center group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 text-electric-blue group-hover:text-white transition-colors duration-300" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-electric-blue transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {feature.description}
                      </p>

                      {/* Benefits List */}
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Right Column - Visual/Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="bg-gradient-electric rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-white/5 bg-opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Our Track Record</h3>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={inView ? { scale: 1, rotate: 0 } : {}}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.6, type: "spring" }}
                        className="text-center"
                      >
                        <Icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                        <div className="text-2xl font-bold">{stat.number}</div>
                        <div className="text-blue-100 text-sm">{stat.label}</div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Client Testimonial Quote */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="mt-8 pt-6 border-t border-white/20"
                >
                  <p className="text-blue-100 italic mb-3">
                    "bbb Africa transformed our digital infrastructure and helped us achieve 
                    300% growth in online sales within just 6 months."
                  </p>
                  <div className="text-white font-medium">
                    Sarah Mwangi, CEO at KenyaTech Solutions
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">24/7 Support</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-gold-400 rounded-xl p-4 shadow-lg"
            >
              <div className="flex items-center space-x-2 text-white">
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">ISO Certified</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-gray-50 dark:bg-gray-800 rounded-full p-2 pr-6">
            <div className="bg-electric-blue text-white w-10 h-10 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <span className="text-gray-700 dark:text-gray-300">
              Join 50+ successful companies that trust bbb Africa
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs