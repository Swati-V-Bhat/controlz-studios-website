import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (sectionId) => {
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-white shadow-md'
      }`}
    >
      <nav className="w-full h-16 mx-auto flex justify-between items-center px-8">
        {/* Logo */}
        <div className="logo">
          <Link to="/" onClick={() => handleNavClick('home')}>
            <img src="/images/logo.svg" alt="ControlZ Studios" className="w-18 h-12" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-inter font-medium">
          <li>
            <button 
              onClick={() => handleNavClick('home')}
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleNavClick('about')}
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              About
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleNavClick('portfolio')}
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              Portfolio
            </button>
          </li>
          <li>
            <button 
              onClick={() => handleNavClick('services')}
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              Services
            </button>
          </li>
          <li>
            <Link 
              to="/blogs"
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              Blogs
            </Link>
          </li>
          <li>
            <button 
              onClick={() => handleNavClick('contact')}
              className="text-gray-700 hover:text-black hover:underline transition-colors"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-lg md:hidden">
            <ul className="flex flex-col items-center py-8 gap-6 font-inter font-medium">
              <li>
                <button 
                  onClick={() => handleNavClick('home')}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('about')}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('portfolio')}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('services')}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <Link 
                  to="/blogs"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header