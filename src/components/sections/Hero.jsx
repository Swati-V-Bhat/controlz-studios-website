import { useEffect, useState } from 'react'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  const fullText = 'Undo the Noise. Design What Matters.'
  const mobileText = 'Undo the Noise.\nDesign What Matters.'

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 992)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) {
      // No typing animation on mobile
      setDisplayText(mobileText)
      setIsTyping(false)
      return
    }

    // Typing animation for desktop
    let i = 0
    const speed = 150

    const typeWriter = () => {
      if (i < fullText.length) {
        setDisplayText(fullText.substring(0, i + 1))
        i++
        setTimeout(typeWriter, speed)
      } else {
        setIsTyping(false)
      }
    }

    const timer = setTimeout(typeWriter, 2000)
    return () => clearTimeout(timer)
  }, [isMobile])

  const handleWorkWithUs = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      id="home" 
      className="min-h-screen w-full pt-24 pb-16 px-5 flex items-center justify-center grid-pattern font-montserrat"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
        <div className="flex items-center flex-col">
          <div className="mt-10 mb-4">
            <h1 
              className={`text-3xl md:text-5xl font-semibold text-gray-900 leading-tight max-w-4xl mx-auto ${
                isTyping ? 'border-r-2 border-gray-900' : ''
              } ${
                isMobile ? 'whitespace-pre-line' : 'whitespace-nowrap'
              }`}
            >
              {displayText}
            </h1>
          </div>
          
          <p className="text-base md:text-2xl max-w-4xl mx-auto leading-relaxed text-gray-700 min-w-full md:min-w-0">
            We don't just design — we diagnose. Then, we undo what's broken and rebuild with insight,
            beauty, and meaning.
            This is strategy-led design for a world full of noise.
          </p>
        </div>

        <button
          onClick={handleWorkWithUs}
          className="mt-8 border-2 border-black px-6 py-3 text-base font-inter text-black rounded-full transition-all duration-300 hover:bg-black hover:text-white"
        >
          Work with us
        </button>
      </div>
    </section>
  )
}

export default Hero