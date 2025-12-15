import { ChevronRight } from 'lucide-react'

function Hero({ scrollToSection }) {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="title-line">Building</span>
            <span className="title-line highlight">Partnerships</span>
            <span className="title-line">That Elevate</span>
          </h1>
          <p className="hero-subtitle">
            Level 1 B-BBEE industrial services company delivering excellence in maintenance, 
            hygiene, and safety solutions across Gauteng and Mpumalanga.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('services')}>
              Our Services <ChevronRight size={20} />
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero