import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Twitter, 
  Linkedin, 
  Facebook,
  BookOpen,
  Tag,
  Heart,
  MessageCircle,
  ArrowRight
} from 'lucide-react'

const BlogPost = () => {
  const { slug } = useParams()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // Mock blog post data - in a real app, this would come from an API
  const post = {
    id: 1,
    title: 'The Future of AI in African Business: Opportunities and Challenges',
    slug: 'future-ai-african-business',
    excerpt: 'Explore how artificial intelligence is reshaping the business landscape across Africa, from fintech innovations to agricultural solutions.',
    author: 'David Ochieng',
    authorRole: 'Head of AI/ML',
    authorBio: 'David is our AI/ML expert with a PhD in Computer Science and over 8 years of experience building intelligent systems for African businesses.',
    publishDate: '2024-02-15',
    readTime: '8 min',
    category: 'AI & ML',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Africa Tech', 'Business Innovation'],
    views: 2341,
    likes: 89,
    comments: 23,
    image: '/api/placeholder/1200/600',
    content: `
      <p>Artificial Intelligence is no longer a futuristic concept—it's a present reality that's transforming businesses across Africa. From mobile banking innovations in Kenya to smart farming solutions in Ghana, AI is creating unprecedented opportunities for growth and efficiency.</p>

      <h2>The Current State of AI in Africa</h2>
      <p>Africa's AI landscape is rapidly evolving, with countries like Kenya, Nigeria, and South Africa leading the charge. The continent's unique challenges—from financial inclusion to agricultural productivity—are driving innovative AI solutions that often leapfrog traditional approaches.</p>

      <h3>Key Areas of AI Implementation</h3>
      <p>Several sectors are experiencing significant transformation through AI adoption:</p>
      <ul>
        <li><strong>Financial Services:</strong> AI-powered credit scoring and fraud detection are making financial services more accessible to the unbanked population.</li>
        <li><strong>Agriculture:</strong> Machine learning models are helping farmers optimize crop yields and predict weather patterns.</li>
        <li><strong>Healthcare:</strong> AI diagnostic tools are improving healthcare delivery in remote areas.</li>
        <li><strong>Transportation:</strong> Smart traffic management systems are reducing congestion in major cities.</li>
      </ul>

      <blockquote>
        "AI is not about replacing human intelligence, but augmenting it to solve uniquely African challenges." - Tech Innovation Summit 2024
      </blockquote>

      <h2>Opportunities on the Horizon</h2>
      <p>The potential for AI in African business is enormous. Here are some key opportunities:</p>

      <h3>1. Leapfrogging Traditional Infrastructure</h3>
      <p>Africa has a unique advantage in that it can skip outdated systems and implement cutting-edge AI solutions from the ground up. This is particularly evident in mobile banking and digital payments.</p>

      <h3>2. Solving Local Challenges</h3>
      <p>AI solutions developed in Africa often address specific local challenges, making them highly effective and potentially exportable to other emerging markets.</p>

      <h3>3. Youth and Innovation</h3>
      <p>Africa's young, tech-savvy population is driving innovation in AI, creating startups and solutions that are gaining global recognition.</p>

      <h2>Challenges to Overcome</h2>
      <p>Despite the opportunities, several challenges need to be addressed:</p>

      <h3>Data Infrastructure</h3>
      <p>Many AI applications require robust data infrastructure, which is still developing in many parts of Africa. Reliable internet connectivity and data storage solutions are essential for AI implementation.</p>

      <h3>Skills Gap</h3>
      <p>There's a significant need for AI talent development. Educational institutions and training programs must evolve to meet the demand for AI professionals.</p>

      <h3>Regulatory Framework</h3>
      <p>Clear regulatory guidelines for AI implementation, data privacy, and ethical AI use need to be established to ensure responsible development.</p>

      <h2>Best Practices for AI Implementation</h2>
      <p>Based on our experience working with African businesses, here are key best practices:</p>
      <ol>
        <li><strong>Start Small:</strong> Begin with pilot projects to understand AI's impact before scaling.</li>
        <li><strong>Focus on Business Value:</strong> Ensure AI implementations solve real business problems.</li>
        <li><strong>Invest in Data Quality:</strong> Good AI requires good data—invest in data collection and cleaning processes.</li>
        <li><strong>Build Local Expertise:</strong> Train your team or partner with local AI experts.</li>
        <li><strong>Consider Ethical Implications:</strong> Ensure AI implementations are fair and unbiased.</li>
      </ol>

      <h2>Looking Ahead</h2>
      <p>The future of AI in African business is bright. As infrastructure improves and more talent enters the field, we can expect to see even more innovative solutions emerging from the continent.</p>

      <p>Organizations that embrace AI now will have a significant competitive advantage in the years to come. The key is to start with clear objectives, invest in the right infrastructure, and build the necessary capabilities.</p>

      <h2>Conclusion</h2>
      <p>AI represents a transformative opportunity for African businesses. While challenges exist, the potential benefits far outweigh the risks for organizations willing to invest in AI capabilities. The time to act is now—the AI revolution is already underway in Africa.</p>
    `
  }

  const relatedPosts = [
    {
      id: 2,
      title: 'Machine Learning for Agricultural Productivity in Kenya',
      slug: 'ml-agricultural-productivity-kenya',
      category: 'AI & ML',
      readTime: '6 min',
      image: '/api/placeholder/400/250'
    },
    {
      id: 3,
      title: 'Building AI-Powered Fintech Solutions',
      slug: 'ai-fintech-solutions',
      category: 'AI & ML',
      readTime: '10 min',
      image: '/api/placeholder/400/250'
    },
    {
      id: 4,
      title: 'Ethical AI Development in Emerging Markets',
      slug: 'ethical-ai-emerging-markets',
      category: 'AI & ML',
      readTime: '7 min',
      image: '/api/placeholder/400/250'
    }
  ]

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const shareUrl = `${window.location.origin}/blog/${post.slug}`

  return (
    <article className="min-h-screen">
      {/* Hero Section */}
      <section ref={ref} className="relative py-16 bg-gradient-to-br from-electric-blue/5 to-purple-600/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Back Button */}
            <Link 
              to="/blog" 
              className="inline-flex items-center text-electric-blue hover:text-blue-600 transition-colors duration-200 mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            {/* Category & Meta */}
            <div className="flex items-center space-x-4 text-sm text-electric-blue mb-4">
              <div className="flex items-center">
                <Tag className="w-4 h-4 mr-1" />
                <span>{post.category}</span>
              </div>
              <span>•</span>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{formatDate(post.publishDate)}</span>
              </div>
              <span>•</span>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 dark:text-white leading-tight mb-6">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            {/* Author & Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-electric rounded-full flex items-center justify-center text-white font-bold">
                  {post.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{post.author}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{post.authorRole}</div>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center">
                  <BookOpen className="w-4 h-4 mr-1" />
                  <span>{post.views.toLocaleString()} views</span>
                </div>
                <div className="flex items-center">
                  <Heart className="w-4 h-4 mr-1 text-red-500" />
                  <span>{post.likes} likes</span>
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  <span>{post.comments} comments</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Featured Image */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="relative overflow-hidden rounded-2xl mb-12"
                >
                  <div className="aspect-[16/9] bg-gradient-to-br from-electric-blue/20 to-purple-600/20 flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-electric-blue/50" />
                  </div>
                </motion.div>

                {/* Article Body */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="prose prose-lg dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-electric-blue/10 text-electric-blue rounded-full text-sm font-medium hover:bg-electric-blue/20 transition-colors duration-200 cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Author Bio */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-electric rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{post.author}</h4>
                      <p className="text-electric-blue font-medium mb-2">{post.authorRole}</p>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{post.authorBio}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-8">
                  {/* Share */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Share2 className="w-5 h-5 mr-2" />
                      Share Article
                    </h4>
                    <div className="space-y-3">
                      <a
                        href={`https://twitter.com/intent/tweet?text=${post.title}&url=${shareUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                      >
                        <Twitter className="w-5 h-5" />
                        <span>Twitter</span>
                      </a>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                      >
                        <Linkedin className="w-5 h-5" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                      >
                        <Facebook className="w-5 h-5" />
                        <span>Facebook</span>
                      </a>
                    </div>
                  </div>

                  {/* Table of Contents */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Table of Contents</h4>
                    <nav className="space-y-2 text-sm">
                      <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200">
                        The Current State of AI in Africa
                      </a>
                      <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200">
                        Opportunities on the Horizon
                      </a>
                      <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200">
                        Challenges to Overcome
                      </a>
                      <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200">
                        Best Practices for Implementation
                      </a>
                      <a href="#" className="block text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors duration-200">
                        Looking Ahead
                      </a>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">
                Related <span className="text-gradient">Articles</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Continue reading about AI and technology in Africa
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.article
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
                >
                  <Link to={`/blog/${relatedPost.slug}`}>
                    <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="p-6">
                      <div className="text-sm text-electric-blue font-medium mb-2">
                        {relatedPost.category}
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-electric-blue transition-colors duration-300 mb-3 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <span>{relatedPost.readTime}</span>
                        <div className="flex items-center text-electric-blue opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span className="mr-1">Read</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  )
}

export default BlogPost