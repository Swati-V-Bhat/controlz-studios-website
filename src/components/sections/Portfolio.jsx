import { Link } from 'react-router-dom'
import { portfolioItems } from '../../data/portfolio'

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16 px-5 grid-pattern">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat text-gray-800 text-center mb-12">
          Our Work
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Link 
              key={item.id}
              to={`/project/${item.slug}`}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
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
                  {item.tags.map((tag, index) => (
                    <span 
                      key={index}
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
      </div>
    </section>
  )
}

export default Portfolio