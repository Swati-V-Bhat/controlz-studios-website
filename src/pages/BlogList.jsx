import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { blogPosts } from '../data/blogs'
import Footer from '../components/sections/Footer'

const BlogList = () => {
  return (
    <>
      <section className="py-24 px-5 grid-pattern font-inter">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-800 mb-4">
              Latest Insights
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Explore our thinking on branding, UX strategy, and the psychology behind impactful digital
              experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row overflow-hidden"
              >
                <div className="w-full md:w-72 h-64 md:h-72 overflow-hidden flex-shrink-0">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h2 className="text-xl font-montserrat font-semibold text-gray-900 mb-2 leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors group"
                    >
                      Start Reading
                      <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    
                    <div className="flex justify-between items-center text-sm text-gray-500 font-medium">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default BlogList