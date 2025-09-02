import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { portfolioItems } from '../data/portfolio'
import Footer from './sections/Footer'

const ProjectDetail = () => {
  const { slug } = useParams()
  const project = portfolioItems.find(p => p.slug === slug)

  if (!project) {
    return (
      <div className="pt-24 pb-16 px-5 min-h-screen grid-pattern">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-montserrat text-gray-800 mb-4">Project Not Found</h1>
          <Link 
            to="/#portfolio"
            className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  const renderProjectContent = () => {
    switch(project.slug) {
      case 'advista-logo-design':
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-900 mb-6 text-center">
              {project.title}
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed mb-8 font-inter">
              We designed the <strong>logo</strong> for a SaaS marketing tool called{' '}
              <strong>Advista</strong>, focusing on clarity, scalability, and modern brand aesthetics
              that resonate with growth-oriented businesses.
            </p>
            <div className="text-center">
              <img 
                src={project.detailImage} 
                alt={project.title}
                className="max-w-full mx-auto rounded-lg shadow-lg"
              />
            </div>
          </>
        )
      
      case 'learnest-product-design':
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-900 mb-6 text-center">
              {project.title}
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed mb-8 font-inter">
              We designed a product called <strong>Learnest</strong> from scratch — a complete{' '}
              <strong>UX and UI design case study</strong> focusing on user-centered solutions and
              modern interface principles.
            </p>
            <div className="text-center">
              <img 
                src={project.detailImage} 
                alt={project.title}
                className="max-w-full mx-auto rounded-lg shadow-lg"
              />
            </div>
          </>
        )
      
      case 'fairseat-logo-landing-page':
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-900 mb-6 text-center">
              {project.title}
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed mb-4 font-inter">
              We designed the <strong>logo</strong> and <strong>landing page</strong> for the startup{' '}
              <strong>Fairseat</strong>, focusing on a clean visual identity and user-friendly experience.
            </p>
            {project.liveUrl && (
              <div className="text-center mb-8">
                <a 
                  href={project.liveUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
                >
                  View the live site
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            )}
            <div className="text-center">
              <img 
                src={project.detailImage} 
                alt={project.title}
                className="max-w-full mx-auto rounded-lg shadow-lg"
              />
            </div>
          </>
        )
      
      default:
        return (
          <>
            <h1 className="text-4xl md:text-5xl font-montserrat text-gray-900 mb-6 text-center">
              {project.title}
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center leading-relaxed mb-8 font-inter">
              {project.description}
            </p>
            <div className="text-center">
              <img 
                src={project.detailImage || project.image} 
                alt={project.title}
                className="max-w-full mx-auto rounded-lg shadow-lg"
              />
            </div>
          </>
        )
    }
  }

  return (
    <>
      <div className="grid-pattern">
        <main className="pt-36 pb-20 px-5">
          <div className="max-w-6xl mx-auto">
            <Link 
              to="/#portfolio"
              className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors mb-8 text-lg font-medium"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Portfolio
            </Link>

            {renderProjectContent()}

            {/* Project Tags */}
            <div className="flex justify-center gap-2 mt-8 flex-wrap">
              {project.tags.map((tag, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 text-sm border-2 border-black text-black rounded-full font-inter font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}

export default ProjectDetail