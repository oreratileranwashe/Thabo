import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Let's discuss how we can serve your business</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <MapPin className="contact-icon" />
              <div>
                <h4>Locations</h4>
                <p>Gauteng & Mpumalanga</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone className="contact-icon" />
              <div>
                <h4>Phone</h4>
                <p>Contact us for consultation</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p>info@balekane.co.za</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" />
              </div>
              <div className="form-group">
                <textarea placeholder="Tell us about your project" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Send Message <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact