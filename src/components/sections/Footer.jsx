import { Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer id="contact" className="py-16 px-5 grid-pattern text-gray-900 font-inter">
      <div className="max-w-6xl mx-auto">
        <div className="glass p-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img src="/images/logo.svg" alt="ControlZ Studios" className="h-24 object-contain" />
            </div>

            <h2 className="text-3xl md:text-4xl font-montserrat text-gray-900 mb-4">
              Let's Build Something Meaningful Together
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you're shaping a new product, refining your brand, or seeking clarity,
              we're here to help. Let's design with purpose and bring light to your business.
            </p>

            <a 
              href="mailto:hello@thecontrolzstudios.com"
              className="inline-block py-3 px-7 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors duration-300 mb-8"
            >
              Get In Touch
            </a>

            <div className="mb-8">
              <span className="text-gray-700 mb-2 block">Follow Us</span>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://www.instagram.com/contol_z_studios" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 border-2 border-gray-900 rounded-full text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/controlz-studios/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 border-2 border-gray-900 rounded-full text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-8 pt-4 border-t border-gray-200">
            © 2025 All Rights Reserved. ControlZ Studios.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer