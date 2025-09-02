import { services } from '../../data/services'

const Services = () => {
  return (
    <section id="services" className="py-16 px-5 dark-grid-pattern text-white font-inter">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat text-gray-100 text-center mb-12">
          What we do
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-white/10 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className="p-4 rounded-3xl overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
              </div>
              
              <div className="p-6 flex flex-col gap-4 text-left flex-grow">
                <h3 className="text-2xl font-montserrat text-white">
                  {service.title}
                </h3>
                
                <ul className="space-y-3 px-4">
                  {service.features.map((feature, index) => (
                    <li key={index} className="text-gray-300">
                      <strong className="text-white">{feature.title}</strong> – {feature.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services