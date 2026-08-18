import { useState } from 'react'
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="about-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <Link to="/">
              <img src="/Queen B logo.png" alt="Queen B by Nivz" className="logo-image" />
            </Link>
          </div>
          <button 
            className="mobile-menu-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
          </button>
          <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/portfolio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
            <Link to="/bookings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Bookings</Link>
          </div>
        </div>
      </nav>

      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Queen B</h1>
          <div className="decorative-divider">
            <div className="ornament-about"></div>
          </div>
          <p className="about-hero-text">
            Queen B is more than just makeup and styling - it's about 
            celebrating your beauty and making you feel like royalty on your special day.
          </p>
          <p className="about-hero-text">
            With years of experience in bridal makeup and styling, I specialize in 
            creating looks that enhance your natural beauty while respecting cultural 
            traditions and personal preferences.
          </p>
        </div>
      </section>

      {/* About Neevan Section */}
      <section className="package-section christian-section">
        <div className="package-container">
          <h2 className="package-title">Meet Neevan Bullyraj</h2>
          <p className="section-tagline">Educator • Stylist • Creative Visionary</p>
          
          <div className="about-content-wrapper">
            {/* Neevan's Photo */}
            <div className="neevan-photo-container">
              <div className="photo-frame">
                <img src="/Nivz.png" alt="Neevan Bullyraj" className="neevan-photo" />
                <div className="photo-sparkle"></div>
              </div>
            </div>
            
            <div className="about-text-content">
              <p className="about-intro">
                ✨ A multifaceted creative who seamlessly blends the worlds of education, 
                fashion, and bridal artistry in the heart of Durban, South Africa ✨
              </p>
              
              <div className="about-highlights-grid">
                <div className="highlight-card">
                  <div className="highlight-icon">📚</div>
                  <h3 className="highlight-title">Education & Teaching</h3>
                  <p className="highlight-text">
                    English teacher at New West Secondary School in Newlands West, shaping young minds 
                    through Grades 8–12. Beyond the classroom, he's involved in assessments, policy 
                    development, and school governance—truly making a difference in KwaZulu-Natal's 
                    educational landscape.
                  </p>
                </div>

                <div className="highlight-card">
                  <div className="highlight-icon">🎓</div>
                  <h3 className="highlight-title">Academic Excellence</h3>
                  <p className="highlight-text">
                    Armed with undergraduate and honors degrees in language and media studies, 
                    Neevan brings a rich academic foundation that enhances both his teaching prowess 
                    and creative expression.
                  </p>
                </div>

                <div className="highlight-card">
                  <div className="highlight-icon">👗</div>
                  <h3 className="highlight-title">Fashion & Style Icon</h3>
                  <p className="highlight-text">
                    A recognized figure in Durban's fashion scene, gracing prestigious events like the 
                    Hollywoodbets Durban July. As the founder of @bridalqueen30, he transforms brides 
                    into royalty on their most special day.
                  </p>
                </div>

                <div className="highlight-card">
                  <div className="highlight-icon">🇿🇦</div>
                  <h3 className="highlight-title">Cultural Pride</h3>
                  <p className="highlight-text">
                    Proudly Indian and South African, Neevan celebrates his rich heritage by bringing 
                    elements of Indian culture to every platform. <em>"I believe that the true Mzansi 
                    spark dwells within yourself and you just need to channel it."</em>
                  </p>
                </div>

                <div className="highlight-card highlight-card-centered">
                  <div className="highlight-icon">📱</div>
                  <h3 className="highlight-title">Social Media Maven</h3>
                  <p className="highlight-text">
                    With 166,000 followers on TikTok (@Nivzdb) and 14,000 on Instagram (@nivz_danielsbullyraj), 
                    Neevan shares his creative journey—documenting moments "curated through time."
                  </p>
                </div>

                <div className="highlight-card highlight-card-featured">
                  <div className="highlight-icon">👑</div>
                  <h3 className="highlight-title">The Queen B Philosophy</h3>
                  <p className="highlight-text">
                    Through Queen B, Neevan fuses artistic sensibility, cultural awareness, and 
                    meticulous attention to detail to create unforgettable bridal experiences. 
                    He celebrates individuality, honors traditions, and empowers every client 
                    to feel like absolute royalty.
                  </p>
                </div>
              </div>

              <div className="about-quote-section">
                <div className="quote-mark">"</div>
                <p className="about-quote">
                  From shaping young minds in the classroom to transforming brides into queens, 
                  my journey is about celebrating beauty, culture, and the power of self-expression.
                </p>
                <p className="quote-attribution">— Neevan Bullyraj</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Feel Like Royalty?</h2>
          <p className="cta-text">
            Let's create something beautiful together for your special day
          </p>
          <Link to="/bookings">
            <button className="cta-button-secondary">Book Your Consultation</button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Contact</h3>
            <p>(078) 0166251</p>
            <p>neevan.bullyraj@gmail.com</p>
          </div>
          <div className="footer-section">
            <h3>Follow</h3>
            <p>TikTok: @Nivzdb</p>
            <p>Instagram: @BridalQueen30</p>
          </div>
          <div className="footer-section">
            <h3>Banking</h3>
            <p>Capitec Bank</p>
            <p>Acc: 2379059337</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Queen B by Nivz. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default About