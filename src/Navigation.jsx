/*import { Menu, X } from 'lucide-react'

function Navigation({ isMenuOpen, setIsMenuOpen, scrolled, activeSection, scrollToSection }) {
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <div className="logo-mark">B</div>
          <div className="logo-text">
            <span className="company-name">BALEKANE</span>
            <span className="company-tagline">Supplies & Projects</span>
          </div>
        </div>

        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {['home', 'about', 'services', 'commitment', 'contact'].map(item => (
            <a 
              key={item}
              onClick={() => scrollToSection(item)}
              className={activeSection === item ? 'active' : ''}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>

        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}

export default Navigation*/
import { Menu, X } from 'lucide-react'

function Navigation({ isMenuOpen, setIsMenuOpen, scrolled, activeSection, scrollToSection }) {
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <div className="logo-mark">B</div>
          <div className="logo-text">
            <span className="company-name">BALEKANE</span>
            <span className="company-tagline">Supplies & Projects</span>
          </div>
        </div>

        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {['home', 'about', 'services', 'gallery', 'commitment', 'contact'].map(item => (
            <a 
              key={item}
              onClick={() => scrollToSection(item)}
              className={activeSection === item ? 'active' : ''}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>

        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}

export default Navigation