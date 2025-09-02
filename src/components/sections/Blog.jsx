import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { blogPosts } from '../../data/blogs'
import { useRef } from 'react'

const Blog = () => {
  const scrollContainerRef = useRef(null)

  const scrollLeft = () => {
    scrollContainerRef.current?.scrollBy({
      left: -1864, // Width to scroll 3 cards (600px each) + gaps (32px each)
      behavior: 'smooth'
    })
  }

  const scrollRight = () => {
    scrollContainerRef.current?.scrollBy({
      left: 1864, // Width to scroll 3 cards + gaps
      behavior: 'smooth'
    })
  }

  return (
    <section id="blogs" className="py-16 px-5 grid-pattern font-inter">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-montserrat text-gray-800 mb-4">
            Latest Insights
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore our thinking on branding, UX strategy, and the psychology behind impactful digital
            experiences.
          </p>
        </div>

        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto scroll-smooth pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent snap-x snap-mandatory"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {blogPosts.map((post, index) => (
              <article 
                key={post.id}
                className={`bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-row w-[600px] h-72 flex-shrink-0 ${
                  index % 3 === 0 ? 'snap-start' : ''
                }`}
              >
                <div className="w-72 h-72 overflow-hidden flex-shrink-0">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl font-montserrat font-semibold text-gray-900 mb-2 leading-tight">
                      {post.title}
                    </h3>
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

          {/* Navigation Buttons */}
          {blogPosts.length > 3 && (
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={scrollLeft}
                className="flex items-center justify-center w-10 h-10 border-2 border-gray-800 rounded-full text-gray-800 hover:bg-gray-800 hover:text-white transition-all duration-200 transform hover:scale-105"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollRight}
                className="flex items-center justify-center w-10 h-10 border-2 border-gray-800 rounded-full text-gray-800 hover:bg-gray-800 hover:text-white transition-all duration-200 transform hover:scale-105"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <Link 
            to="/blogs"
            className="inline-block px-6 py-3 text-gray-700 hover:text-black hover:underline font-medium text-lg transition-colors"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Blog