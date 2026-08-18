import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import About from './About'
import Portfolio from './Portfolio'
import Bookings from './Bookings'
import AdminDashboard from './Admindashboard'
import './App.css'


function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app">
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
            <Link to="/" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/portfolio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
            <Link to="/bookings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Bookings</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-logo-container">
            <img src="/Queen B logo (no background).png" alt="Queen B" className="hero-logo" />
          </div>
          <div className="hero-divider">
            <div className="ornament"></div>
          </div>
          <Link to="/bookings">
            <button className="cta-button">Book Your Royal Experience</button>
          </Link>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome">
        <div className="welcome-container">
          <div className="section-header">
            <h2 className="section-title">Hey There Beautiful!</h2>
            <div className="title-underline"></div>
          </div>
          <p className="welcome-text">
            Styling may just be lipstick and hairclips to many, however it is an actual art, 
            art created on some of the most beautiful canvases on Earth!
          </p>
          <p className="welcome-text">
            I hope to be part of your special and magical day!
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">Bridal Services</h2>
            <div className="title-underline"></div>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💐</div>
              <h3>Christian Bridal</h3>
              <p>Classic elegance for your special day</p>
              <div className="price">from R2000</div>
            </div>
            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Hindi Bridal</h3>
              <p>Traditional glamour with modern flair</p>
              <div className="price">from R2500</div>
            </div>
            <div className="service-card">
              <div className="service-icon">🌸</div>
              <h3>Tamil Bridal</h3>
              <p>Cultural beauty and sophistication</p>
              <div className="price">from R3000</div>
            </div>
            <div className="service-card">
              <div className="service-icon">💄</div>
              <h3>Occasional Makeup</h3>
              <p>Perfect for any special occasion</p>
              <div className="price">R750</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to feel like royalty?</h2>
          <p className="cta-text">Book your bridal experience today</p>
          <Link to="/bookings">
            <button className="cta-button-secondary">Book Now</button>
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

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App
