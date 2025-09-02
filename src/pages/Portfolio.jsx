import { Link } from 'react-router-dom'
import { portfolioItems } from '../data/portfolio'
import Footer from '../components/sections/Footer'

const Portfolio = () => {
  return (
    <>
      <section className="py-24 px-5 grid-pattern font-inter">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-800 mb-4">
              Our Portfolio
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Explore our collection of design projects, from brand identities to digital experiences. 
              Each project represents our commitment to strategy-led design that drives real results.
            </p>
          </div>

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
                  <h2 className="text-xl font-montserrat font-semibold text-black mb-2">
                    {item.title}
                  </h2>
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

          {/* Call to Action */}
          <div className="text-center mt-16 p-8 bg-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-montserrat font-semibold text-gray-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Let's collaborate to create something meaningful that drives real results for your business.
            </p>
            <a 
              href="mailto:hello@thecontrolzstudios.com"
              className="inline-block py-3 px-7 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors duration-300"
            >
              Start a Project
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Portfolio