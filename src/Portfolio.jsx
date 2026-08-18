import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Portfolio.css';

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Portfolio items with size variants for masonry layout
  const portfolioItems = [
    // Christian Bridal
    {
      id: 1,
      category: 'christian',
      title: 'Classic White Wedding',
      description: 'Timeless elegance for the Christian bride - R2000 (Travel costs included)',
      image: '/Christ1.png',
      size: 'large' // tall or large for featured items
    },
    {
      id: 2,
      category: 'christian',
      title: 'Romantic Bridal Beauty',
      description: 'Soft, romantic bridal styling with natural glowing makeup',
      image: '/Christ2.png',
      size: 'medium'
    },
    {
      id: 3,
      category: 'christian',
      title: 'Contemporary Bridal Elegance',
      description: 'Modern bridal look with classic sophistication',
      image: '/Christ3.png',
      size: 'medium'
    },
    
    // Hindi Bridal
    {
      id: 4,
      category: 'hindi',
      title: 'Hindi Bridal Perfection',
      description: 'Wedding day elegance - R2500. Complete bridal hair and makeup with all styling products',
      image: '/Hindu1.png',
      size: 'tall'
    },
    {
      id: 5,
      category: 'hindi',
      title: 'Mendhi Night Glamour',
      description: 'Stunning Mendhi night look with intricate styling and vibrant makeup',
      image: '/Hindu2.png',
      size: 'large'
    },
    {
      id: 6,
      category: 'hindi',
      title: 'Traditional Hindi Beauty',
      description: 'Classic bridal styling with traditional elements and modern flair',
      image: '/Hindu3.png',
      size: 'medium'
    },
    {
      id: 7,
      category: 'hindi',
      title: 'Huldee Ceremony Glam',
      description: 'Radiant bridal look for Huldee celebration - Full glam hair and makeup',
      image: '/Hindu4.png',
      size: 'medium'
    },
    {
      id: 8,
      category: 'hindi',
      title: 'Three Day Wedding Package',
      description: 'Complete package FROM R4000 - Mendhi, Huldee, and Wedding Day',
      image: '/Hindu5.png',
      size: 'tall'
    },
    
    // Tamil Bridal
    {
      id: 9,
      category: 'tamil',
      title: 'Traditional Tamil Bridal',
      description: 'Complete bridal package with traditional South Indian styling - FROM R3000',
      image: '/Tamil1.png',
      size: 'large'
    },
    {
      id: 10,
      category: 'tamil',
      title: 'South Indian Wedding Elegance',
      description: 'Modern bride with minimal flowers - Bun and plait styling FROM R3500',
      image: '/Tamil2.png',
      size: 'tall'
    },
    {
      id: 11,
      category: 'tamil',
      title: 'Three Day Tamil Wedding',
      description: 'Complete package FROM R4500 - Mehndi, Nelangoo, and Wedding Day',
      image: '/Tamil3.png',
      size: 'medium'
    },
    
    // Occasional
    {
      id: 12,
      category: 'occasional',
      title: 'Evening Glamour',
      description: 'Perfect for special occasions - Hair, makeup, and lashes R750 (Free call out)',
      image: '/Occ1.png',
      size: 'large'
    },
    {
      id: 13,
      category: 'occasional',
      title: 'Party Ready Glam',
      description: 'Bold and beautiful for any celebration - Dressing and draping available',
      image: '/Occ2.png',
      size: 'medium'
    },
    {
      id: 14,
      category: 'occasional',
      title: 'Soft Glam Elegance',
      description: 'Sophisticated styling for formal events and gatherings',
      image: '/Occ3.png',
      size: 'medium'
    },
    {
      id: 15,
      category: 'occasional',
      title: 'Statement Occasion Look',
      description: 'Head-turning makeup and hair for your special moments',
      image: '/Occ4.png',
      size: 'tall'
    },
    
    // General Bridal - Random Beautiful Work
    {
      id: 16,
      category: 'bridal',
      title: 'Bridal Perfection',
      description: 'Flawless bridal artistry showcasing elegance and beauty',
      image: '/Ran1.png',
      size: 'tall'
    },
    {
      id: 17,
      category: 'bridal',
      title: 'Radiant Bride',
      description: 'Natural beauty enhanced with professional styling',
      image: '/Ran2.png',
      size: 'medium'
    },
    {
      id: 18,
      category: 'bridal',
      title: 'Elegant Bridal Styling',
      description: 'Timeless beauty for the modern bride',
      image: '/Ran3.png',
      size: 'large'
    },
    {
      id: 19,
      category: 'bridal',
      title: 'Regal Bridal Look',
      description: 'Adorned like the queen you are',
      image: '/Ran4.png',
      size: 'medium'
    },
    {
      id: 20,
      category: 'bridal',
      title: 'Glamorous Bridal Beauty',
      description: 'Sophisticated makeup and stunning hairstyling',
      image: '/Ran5.png',
      size: 'tall'
    },
    {
      id: 21,
      category: 'bridal',
      title: 'Classic Bridal Elegance',
      description: 'Traditional meets contemporary in perfect harmony',
      image: '/Ran6.png',
      size: 'medium'
    },
    {
      id: 22,
      category: 'bridal',
      title: 'Divine Bridal Artistry',
      description: 'Exquisite attention to detail for your special day',
      image: '/Ran7.png',
      size: 'medium'
    },
    {
      id: 23,
      category: 'bridal',
      title: 'Beautiful Bride',
      description: 'Celebrating your natural radiance with professional styling',
      image: '/Ran8.png',
      size: 'large'
    },
    {
      id: 24,
      category: 'bridal',
      title: 'Stunning Bridal Transformation',
      description: 'Creating unforgettable bridal moments',
      image: '/Ran9.png',
      size: 'medium'
    }
  ];

  return (
    <div className="portfolio">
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
            <Link to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/portfolio" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
            <Link to="/bookings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Bookings</Link>
          </div>
        </div>
      </nav>

      {/* Portfolio Header */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <div className="hero-ornament-top"></div>
          <h1 className="portfolio-title">Our Portfolio</h1>
          <div className="title-underline"></div>
          <p className="portfolio-subtitle">
            A showcase of artistry, elegance, and the beauty we create
          </p>
          <div className="hero-ornament-bottom"></div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="portfolio-gallery">
        <div className="gallery-container">
          <div className="masonry-grid">
            {portfolioItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`masonry-item ${item.size}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="masonry-item-inner">
                  <div className="image-container">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta">
        <div className="portfolio-cta-content">
          <div className="cta-ornament"></div>
          <h2 className="cta-title">Ready to Look Your Best?</h2>
          <p className="cta-text">
            Let us create your perfect look for your special day
          </p>
          <Link to="/bookings">
            <button className="cta-button">Book Your Appointment</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;