import { Target, Shield, Leaf, Users } from 'lucide-react'

function Commitment() {
  const commitments = [
    { icon: <Target size={28} />, title: "Quality Assurance", text: "Adhering to highest industry standards and best practices" },
    { icon: <Shield size={28} />, title: "Safety First", text: "Stringent safety protocols and continuous training investment" },
    { icon: <Leaf size={28} />, title: "Environmental Responsibility", text: "Eco-friendly practices and environmentally responsible products" },
    { icon: <Users size={28} />, title: "Client-Centric", text: "Tailored solutions based on unique requirements" }
  ]

  return (
    <section id="commitment" className="commitment">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Commitment</h2>
          <p className="section-subtitle">Excellence in every project we undertake</p>
        </div>

        <div className="commitment-grid">
          {commitments.map((item, index) => (
            <div key={index} className="commitment-card">
              <div className="commitment-icon">{item.icon}</div>
              <h3 className="commitment-title">{item.title}</h3>
              <p className="commitment-text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mission-statement">
          <p>
            Our mission is to create cleaner, safer, and healthier environments for businesses 
            across industries while nurturing enduring relationships built on trust and excellence.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Commitment