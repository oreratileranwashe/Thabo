import { Wrench, Shield, Zap, Bird, Droplets, Bug, Leaf, Paintbrush } from 'lucide-react'

function Services() {
  const services = [
    {
      icon: <Wrench size={32} />,
      title: "Rope Access Projects",
      description: "Specialized cleaning and maintenance in challenging environments like FMCG warehouses using advanced rope access techniques."
    },
    {
      icon: <Shield size={32} />,
      title: "Confined Spaces",
      description: "Certified teams proficient in working within confined spaces, adhering to strict safety protocols and regulations."
    },
    {
      icon: <Zap size={32} />,
      title: "Solar Panel Cleaning",
      description: "Eco-friendly cleaning services using specialized equipment to maximize efficiency and longevity of solar energy systems."
    },
    {
      icon: <Bird size={32} />,
      title: "Bird Proofing",
      description: "Humane and environmentally friendly bird control methods to protect your premises from unwanted avian intruders."
    },
    {
      icon: <Droplets size={32} />,
      title: "Gutter Cleaning",
      description: "Maintain your building's drainage system integrity, preventing water damage and ensuring proper water flow."
    },
    {
      icon: <Wrench size={32} />,
      title: "Industrial Equipment",
      description: "Comprehensive repairs and maintenance services to keep machinery in optimal working condition with minimal downtime."
    },
    {
      icon: <Bug size={32} />,
      title: "Pest Management",
      description: "Integrated pest control services protecting premises, products, and goods while ensuring health and safety compliance."
    },
    {
      icon: <Paintbrush size={32} />,
      title: "Building Maintenance",
      description: "Complete building maintenance services including painting, plumbing, and general facility upkeep."
    },
    {
      icon: <Leaf size={32} />,
      title: "Professional Gardening",
      description: "Expert landscaping and garden maintenance services to create and maintain beautiful, healthy outdoor spaces for your property."
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive industrial solutions for your business</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services