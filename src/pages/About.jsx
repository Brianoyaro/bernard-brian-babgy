import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Award, 
  Zap, 
  Shield, 
  CheckCircle,
  Linkedin,
  Twitter,
  Mail,
  ArrowRight,
  MapPin,
  Calendar
} from 'lucide-react'

const About = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [storyRef, storyInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const values = [
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We continuously explore cutting-edge technologies and methodologies to deliver solutions that push boundaries and create new possibilities.',
      color: 'blue'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in everything we do, from code quality to customer service, ensuring exceptional outcomes every time.',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Security is embedded in our DNA. We implement robust security measures to protect your data and ensure complete peace of mind.',
      color: 'red'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We believe in transparent communication, honest practices, and building trust through reliable partnerships and ethical conduct.',
      color: 'green'
    }
  ]

  const teamMembers = [
    {
      name: 'Bernard Kiprotich',
      position: 'CEO & Founder',
      image: '/api/placeholder/300/300',
      bio: 'Serial entrepreneur with 10+ years in African tech. Passionate about leveraging technology to solve real-world problems.',
      skills: ['Strategic Planning', 'Business Development', 'Tech Leadership'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'bernard@bbbafrica.com'
      }
    },
    {
      name: 'Sylvia Wanjiku',
      position: 'CTO',
      image: '/api/placeholder/300/300',
      bio: 'Full-stack architect with expertise in cloud infrastructure and AI. Leading our technical innovation initiatives.',
      skills: ['Cloud Architecture', 'AI/ML', 'DevOps'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sylvia@bbbafrica.com'
      }
    },
    {
      name: 'Brian Mwangi',
      position: 'Lead Developer',
      image: '/api/placeholder/300/300',
      bio: 'Senior software engineer specializing in scalable web applications and mobile development with React and React Native.',
      skills: ['React/React Native', 'Node.js', 'Mobile Development'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'brian@bbbafrica.com'
      }
    },
    {
      name: 'Grace Akinyi',
      position: 'Head of Cybersecurity',
      image: '/api/placeholder/300/300',
      bio: 'Cybersecurity expert with certifications in ethical hacking and security auditing. Protecting businesses across Africa.',
      skills: ['Penetration Testing', 'Security Audits', 'Compliance'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'grace@bbbafrica.com'
      }
    },
    {
      name: 'David Ochieng',
      position: 'Head of AI/ML',
      image: '/api/placeholder/300/300',
      bio: 'Data scientist and ML engineer with PhD in Computer Science. Building intelligent solutions for African businesses.',
      skills: ['Machine Learning', 'Data Science', 'Python'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'david@bbbafrica.com'
      }
    },
    {
      name: 'Fatuma Hassan',
      position: 'UI/UX Design Lead',
      image: '/api/placeholder/300/300',
      bio: 'Creative designer passionate about creating intuitive and beautiful user experiences that delight customers.',
      skills: ['UI/UX Design', 'User Research', 'Design Systems'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'fatuma@bbbafrica.com'
      }
    }
  ]

  const stats = [
    { number: '50+', label: 'Team Members', icon: Users },
    { number: '100+', label: 'Projects Delivered', icon: CheckCircle },
    { number: '5+', label: 'Years Experience', icon: Calendar },
    { number: '3', label: 'Office Locations', icon: MapPin }
  ]

  const milestones = [
    { year: '2019', title: 'Company Founded', description: 'Started with a vision to transform African businesses through technology' },
    { year: '2020', title: 'First Major Contract', description: 'Secured our first enterprise client in the banking sector' },
    { year: '2021', title: 'Team Expansion', description: 'Grew our team to 20+ specialists across different domains' },
    { year: '2022', title: 'ISO Certification', description: 'Achieved ISO 27001 certification for information security' },
    { year: '2023', title: 'Regional Expansion', description: 'Opened offices in Uganda and Tanzania' },
    { year: '2024', title: 'AI Innovation Hub', description: 'Launched dedicated AI/ML research and development center' }
  ]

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
              About <span className="text-gradient">bbb Africa</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              We're a team of passionate technologists committed to transforming 
              African businesses through innovative digital solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Join Our Team
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline"
              >
                Download Company Profile
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Story Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  bbb Africa was born from a simple yet powerful vision: to bridge the digital divide 
                  and empower African businesses with world-class technology solutions. Founded in 2019 
                  by a team of experienced technologists, we recognized the unique challenges and 
                  opportunities in the African market.
                </p>
                <p>
                  Starting as a small software development company in Nairobi, we've grown into a 
                  comprehensive technology partner serving clients across East Africa. Our journey 
                  has been marked by continuous innovation, strategic partnerships, and an unwavering 
                  commitment to excellence.
                </p>
                <p>
                  Today, we're proud to be at the forefront of Africa's digital transformation, 
                  helping businesses harness the power of technology to achieve sustainable growth 
                  and competitive advantage in the global marketplace.
                </p>
              </div>

              {/* Mission & Vision */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-electric-blue/10 dark:bg-electric-blue/20 rounded-xl">
                  <Target className="w-8 h-8 text-electric-blue mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Our Mission</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    To empower African businesses with innovative technology solutions that drive 
                    growth, efficiency, and competitive advantage.
                  </p>
                </div>
                <div className="p-6 bg-purple-100/50 dark:bg-purple-900/20 rounded-xl">
                  <Eye className="w-8 h-8 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Our Vision</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    To be Africa's leading technology partner, recognized for innovation, 
                    excellence, and transformative impact across industries.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Our Journey</h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    animate={storyInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-electric-blue rounded-full flex items-center justify-center text-white font-bold">
                      {milestone.year}
                    </div>
                    <div className="flex-1 pb-6">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{milestone.title}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              These core values guide every decision we make and define who we are as a company.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300
                    ${value.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600' : ''}
                    ${value.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/20 text-purple-600' : ''}
                    ${value.color === 'red' ? 'bg-red-100 dark:bg-red-900/20 text-red-600' : ''}
                    ${value.color === 'green' ? 'bg-green-100 dark:bg-green-900/20 text-green-600' : ''}
                  `}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 group-hover:text-electric-blue transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={valuesInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6, type: "spring" }}
                  className="text-center"
                >
                  <Icon className="w-8 h-8 text-electric-blue mx-auto mb-4" />
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              The brilliant minds behind our innovative solutions. Our diverse team brings together 
              expertise from across the technology spectrum.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card group"
              >
                {/* Image Placeholder */}
                <div className="w-24 h-24 bg-gradient-electric rounded-full mx-auto mb-6 flex items-center justify-center text-white font-bold text-xl">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>

                {/* Member Info */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-electric-blue font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-electric-blue/10 text-electric-blue rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4">
                  <motion.a
                    href={member.social.linkedin}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300"
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href={member.social.twitter}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 text-blue-400 rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors duration-300"
                  >
                    <Twitter className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href={`mailto:${member.social.email}`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-electric rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Join Our Growing Team
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals who share our passion for 
                innovation and excellence. Explore career opportunities at bbb Africa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-electric-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300"
                >
                  View Open Positions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-electric-blue transition-colors duration-300"
                >
                  Send Your CV
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About