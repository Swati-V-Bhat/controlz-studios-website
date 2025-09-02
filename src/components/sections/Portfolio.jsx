import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { portfolioItems } from '../../data/portfolio'
import { useRef } from 'react'

const Portfolio = () => {
  const scrollContainerRef = useRef(null)

  const scrollLeft = () => {
    scrollContainerRef.current?.scrollBy({
      left: -1100, // Width to scroll 3 cards + gaps
      behavior: 'smooth'
    })
  }

  const scrollRight = () => {
    scrollContainerRef.current?.scrollBy({
      left: 1100, // Width to scroll 3 cards + gaps
      behavior: 'smooth'
    })
  }

  return (
    <section id="portfolio" className="py-16 px-5 grid-pattern">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat text-gray-800 text-center mb-12">
          Our Work
        </h2>
        
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto scroll-smooth pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent snap-x snap-mandatory"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {portfolioItems.map((item, index) => (
              <Link 
                key={item.id}
                to={`/project/${item.slug}`}
                className={`group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer w-80 flex-shrink-0 ${
                  index % 3 === 0 ? 'snap-start' : ''
                }`}
              >
                <div className="w-full h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-semibold text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 font-inter mb-4 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 text-xs border-2 border-black text-black rounded-full font-inter font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Navigation Buttons */}
          {portfolioItems.length > 3 && (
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

        {/* View More Portfolio Button */}
        <div className="text-center mt-8">
          <Link 
            to="/portfolio"
            className="inline-block px-6 py-3 text-gray-700 hover:text-black hover:underline font-medium text-lg transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Portfolio