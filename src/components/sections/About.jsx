const About = () => {
  return (
    <section id="about" className="py-24 px-5 dark-grid-pattern font-montserrat">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat text-gray-100 text-center mb-16">
          About Us
        </h2>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          <div className="flex-1 max-w-2xl">
            <p className="text-lg text-gray-200 leading-relaxed mb-6">
              We're a design-led studio that blends insight with aesthetics to create bold, purpose-driven work.
              Our goal is to craft experiences that connect with people and help brands grow. Every project is a
              chance to solve real problems and turn creative ideas into meaningful results.
            </p>
            <p className="text-lg text-gray-200 leading-relaxed">
              What sets us apart is our use of design psychology and user research. We study behavior, emotion,
              and motivation to create intuitive, engaging experiences. From color theory to UX heuristics, every
              decision is backed by strategy and empathy — ensuring our work not only looks great but drives real
              impact.
            </p>
          </div>
          
          <div className="flex-1 max-w-md flex justify-center items-center">
            <img 
              src="/images/logo.svg" 
              alt="ControlZ Studios Logo" 
              className="w-80 md:w-96 lg:w-full max-w-lg object-contain filter invert brightness-95"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About