function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Balekane</h2>
          <p className="section-subtitle">Partners in Excellence Since 2021</p>
        </div>
        
        <div className="about-content">
          <div className="about-card">
            <p className="about-text">
              <strong>Balekane</strong> - a Sotho name meaning "partners" - embodies our commitment 
              to building lasting relationships through exceptional service delivery.
            </p>
            <p className="about-text">
              As a Level 1 B-BBEE company with branches in Mpumalanga and Gauteng, we bring 
              highly skilled teams specializing in elevated height work using diverse methodologies.
            </p>
            <p className="about-text">
              Our dedicated permanent staff ensures consistent, professional service delivery 
              while maintaining the highest quality and safety standards across all projects.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">Level 1</div>
              <div className="stat-label">B-BBEE Certified</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">2</div>
              <div className="stat-label">Regional Branches</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Safety Focused</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About