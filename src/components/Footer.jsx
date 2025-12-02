import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowRight,
  Code,
  Shield,
  Server,
  Brain
} from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const services = [
    { name: 'Software Development', href: '/services', icon: Code },
    { name: 'Cybersecurity', href: '/services', icon: Shield },
    { name: 'Cloud Solutions', href: '/services', icon: Server },
    { name: 'AI & Machine Learning', href: '/services', icon: Brain },
  ]

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Instagram', href: '#', icon: Instagram },
  ]

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container-custom py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-electric rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">b</span>
              </div>
              <span className="text-xl font-display font-bold text-gray-900 dark:text-white">
                bbb <span className="text-electric-blue">Africa</span>
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Transforming African businesses through cutting-edge technology solutions. 
              We deliver innovation, security, and excellence in every project.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-electric-blue/10 rounded-lg flex items-center justify-center text-electric-blue hover:bg-electric-blue hover:text-white transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex items-center text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform duration-200" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <li key={service.name}>
                    <Link
                      to={service.href}
                      className="group flex items-center text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
                    >
                      <Icon className="w-4 h-4 mr-3 text-electric-blue group-hover:scale-110 transition-transform duration-200" />
                      {service.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-electric-blue mt-0.5" />
                <div className="text-gray-600 dark:text-gray-400">
                  <p>Nairobi, Kenya</p>
                  <p>Westlands Business District</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-electric-blue" />
                <a
                  href="tel:+254700000000"
                  className="text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
                >
                  +254 700 000 000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-electric-blue" />
                <a
                  href="mailto:info@bbbafrica.com"
                  className="text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
                >
                  info@bbbafrica.com
                </a>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900 dark:text-white">Stay Updated</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-electric-blue text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} bbb Africa. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link
                to="/privacy"
                className="text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link
                to="/sitemap"
                className="text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer