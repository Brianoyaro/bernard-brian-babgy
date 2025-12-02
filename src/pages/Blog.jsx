import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { 
  Calendar, 
  Clock, 
  User, 
  Search, 
  Filter, 
  ArrowRight, 
  BookOpen,
  TrendingUp,
  Tag
} from 'lucide-react'

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const categories = ['All', 'Technology', 'AI & ML', 'Cybersecurity', 'Business', 'Tutorials', 'Industry Insights']

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in African Business: Opportunities and Challenges',
      slug: 'future-ai-african-business',
      excerpt: 'Explore how artificial intelligence is reshaping the business landscape across Africa, from fintech innovations to agricultural solutions.',
      content: 'Full article content would go here...',
      author: 'David Ochieng',
      authorRole: 'Head of AI/ML',
      publishDate: '2024-02-15',
      readTime: '8 min',
      category: 'AI & ML',
      tags: ['Artificial Intelligence', 'Machine Learning', 'Africa Tech', 'Business Innovation'],
      featured: true,
      views: 2341,
      likes: 89,
      image: '/api/placeholder/800/400'
    },
    {
      id: 2,
      title: 'Cybersecurity Best Practices for Kenyan SMEs',
      slug: 'cybersecurity-kenyan-smes',
      excerpt: 'Essential security measures that small and medium enterprises in Kenya should implement to protect their digital assets.',
      content: 'Full article content would go here...',
      author: 'Grace Akinyi',
      authorRole: 'Head of Cybersecurity',
      publishDate: '2024-02-10',
      readTime: '6 min',
      category: 'Cybersecurity',
      tags: ['Cybersecurity', 'SME', 'Kenya', 'Digital Security'],
      featured: true,
      views: 1876,
      likes: 67,
      image: '/api/placeholder/800/400'
    },
    {
      id: 3,
      title: 'Building Scalable Web Applications with React and Node.js',
      slug: 'scalable-web-apps-react-nodejs',
      excerpt: 'A comprehensive guide to creating robust, scalable web applications using modern JavaScript technologies.',
      content: 'Full article content would go here...',
      author: 'Brian Mwangi',
      authorRole: 'Lead Developer',
      publishDate: '2024-02-05',
      readTime: '12 min',
      category: 'Tutorials',
      tags: ['React', 'Node.js', 'Web Development', 'Scalability'],
      featured: true,
      views: 3102,
      likes: 124,
      image: '/api/placeholder/800/400'
    },
    {
      id: 4,
      title: 'Digital Transformation Trends in East Africa',
      slug: 'digital-transformation-east-africa',
      excerpt: 'Analyzing the key trends driving digital transformation across East African markets and their impact on business growth.',
      content: 'Full article content would go here...',
      author: 'Bernard Kiprotich',
      authorRole: 'CEO & Founder',
      publishDate: '2024-01-28',
      readTime: '10 min',
      category: 'Business',
      tags: ['Digital Transformation', 'East Africa', 'Business Growth', 'Technology Adoption'],
      featured: false,
      views: 1654,
      likes: 78,
      image: '/api/placeholder/800/400'
    },
    {
      id: 5,
      title: 'Cloud Migration Strategies for African Businesses',
      slug: 'cloud-migration-african-businesses',
      excerpt: 'Best practices and strategies for successfully migrating your business infrastructure to the cloud.',
      content: 'Full article content would go here...',
      author: 'Sylvia Wanjiku',
      authorRole: 'CTO',
      publishDate: '2024-01-22',
      readTime: '9 min',
      category: 'Technology',
      tags: ['Cloud Computing', 'Migration', 'AWS', 'Azure'],
      featured: false,
      views: 2187,
      likes: 95,
      image: '/api/placeholder/800/400'
    },
    {
      id: 6,
      title: 'The Rise of Mobile Money: Lessons from Kenya',
      slug: 'mobile-money-kenya-lessons',
      excerpt: 'How Kenya became a global leader in mobile money innovation and what other countries can learn.',
      content: 'Full article content would go here...',
      author: 'Fatuma Hassan',
      authorRole: 'UI/UX Design Lead',
      publishDate: '2024-01-18',
      readTime: '7 min',
      category: 'Industry Insights',
      tags: ['Mobile Money', 'FinTech', 'Kenya', 'Innovation'],
      featured: false,
      views: 1432,
      likes: 56,
      image: '/api/placeholder/800/400'
    },
    {
      id: 7,
      title: 'Getting Started with Docker: A Developer\'s Guide',
      slug: 'docker-developers-guide',
      excerpt: 'Learn the fundamentals of containerization with Docker and how to integrate it into your development workflow.',
      content: 'Full article content would go here...',
      author: 'Brian Mwangi',
      authorRole: 'Lead Developer',
      publishDate: '2024-01-15',
      readTime: '15 min',
      category: 'Tutorials',
      tags: ['Docker', 'Containerization', 'DevOps', 'Development'],
      featured: false,
      views: 2876,
      likes: 142,
      image: '/api/placeholder/800/400'
    },
    {
      id: 8,
      title: 'Sustainable Tech Solutions for African Agriculture',
      slug: 'sustainable-tech-african-agriculture',
      excerpt: 'Exploring how technology can help create more sustainable and productive agricultural systems across Africa.',
      content: 'Full article content would go here...',
      author: 'David Ochieng',
      authorRole: 'Head of AI/ML',
      publishDate: '2024-01-10',
      readTime: '11 min',
      category: 'Industry Insights',
      tags: ['AgriTech', 'Sustainability', 'IoT', 'Agriculture'],
      featured: false,
      views: 1698,
      likes: 83,
      image: '/api/placeholder/800/400'
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredPosts = blogPosts.filter(post => post.featured)
  const popularPosts = [...blogPosts].sort((a, b) => b.views - a.views).slice(0, 3)

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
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
              Our <span className="text-gradient">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Insights, tutorials, and perspectives on technology, innovation, 
              and digital transformation from our team of experts.
            </p>
            
            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="max-w-md mx-auto"
            >
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email for updates"
                  className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-electric-blue text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-300"
                >
                  Subscribe
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Featured <span className="text-gradient">Articles</span>
              </h2>
              <div className="flex items-center text-electric-blue">
                <TrendingUp className="w-5 h-5 mr-2" />
                <span className="font-medium">Trending Now</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Main Featured Post */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="lg:row-span-2"
              >
                <Link to={`/blog/${featuredPosts[0]?.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl mb-4">
                    <div className="aspect-[4/3] bg-gradient-to-br from-electric-blue/20 to-purple-600/20 flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-electric-blue/50" />
                    </div>
                    <div className="absolute top-4 left-4 bg-electric-blue text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm text-electric-blue">
                      <Tag className="w-4 h-4" />
                      <span>{featuredPosts[0]?.category}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300">
                      {featuredPosts[0]?.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {featuredPosts[0]?.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {featuredPosts[0]?.author}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {featuredPosts[0]?.readTime}
                        </span>
                      </div>
                      <span>{formatDate(featuredPosts[0]?.publishDate)}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Secondary Featured Posts */}
              <div className="space-y-6">
                {featuredPosts.slice(1, 3).map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                  >
                    <Link to={`/blog/${post.slug}`} className="group block">
                      <div className="flex space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-electric-blue font-medium mb-1">
                            {post.category}
                          </div>
                          <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300 line-clamp-2 mb-2">
                            {post.title}
                          </h4>
                          <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                            <span>{post.author}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                            <span>•</span>
                            <span>{formatDate(post.publishDate)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Filters */}
              <div className="mb-8 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Latest Articles
                  </h2>
                  
                  {/* Search */}
                  <div className="relative max-w-xs">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <motion.button
                      key={category}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        selectedCategory === category
                          ? 'bg-electric-blue text-white'
                          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-electric-blue/10 hover:text-electric-blue border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      {category}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Posts Grid */}
              <div className="space-y-8">
                {filteredPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                  >
                    <Link to={`/blog/${post.slug}`} className="group block">
                      <div className="md:flex">
                        <div className="md:flex-shrink-0">
                          <div className="h-48 w-full md:w-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                            <BookOpen className="w-8 h-8 text-gray-400" />
                          </div>
                        </div>
                        <div className="p-6 flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <div className="text-sm text-electric-blue font-medium">
                              {post.category}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {formatDate(post.publishDate)}
                            </div>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300 mb-3">
                            {post.title}
                          </h3>
                          
                          <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                              <span className="flex items-center">
                                <User className="w-4 h-4 mr-1" />
                                {post.author}
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {post.readTime}
                              </span>
                            </div>
                            <div className="flex items-center text-electric-blue font-medium group-hover:translate-x-1 transition-transform duration-200">
                              <span className="mr-2">Read More</span>
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>

              {/* No Results */}
              {filteredPosts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No articles found</h3>
                  <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Popular Posts */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-electric-blue" />
                  Popular Posts
                </h3>
                <div className="space-y-4">
                  {popularPosts.map((post, index) => (
                    <div key={post.id} className="flex space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-electric-blue text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="text-sm font-medium text-gray-900 dark:text-white hover:text-electric-blue transition-colors duration-200 line-clamp-2"
                        >
                          {post.title}
                        </Link>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {post.views.toLocaleString()} views
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-electric rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-3">Stay Updated</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Get the latest articles and insights delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-100 focus:outline-none focus:bg-white/30"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-2 bg-white text-electric-blue font-medium rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    Subscribe
                  </motion.button>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => {
                    const count = blogPosts.filter(post => post.category === category).length
                    return (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors duration-200 ${
                          selectedCategory === category
                            ? 'bg-electric-blue/10 text-electric-blue'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span>{category}</span>
                        <span className="text-sm">{count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog