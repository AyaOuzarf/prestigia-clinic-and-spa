import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';
import logoImage from '../assets/images/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      {/* Decorative background elements */}
      <div className="header-bg">
        <div className="background-shapes">
          <div className="shape-circle golden"></div>
          <div className="shape-blob elegant"></div>
          <div className="mandala-bg"></div>
        </div>
        <div className="floating-leaves">
          <div className="leaf leaf-1">🌿</div>
          <div className="leaf leaf-2">🌿</div>
        </div>
      </div>

      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/" onClick={closeMenu}>
              <div className="logo-container">
                <div className="logo-showcase">
                  <div className="logo-glow"></div>
                  <img src={logoImage} alt="Prestigia Clinic & Spa" className="logo-image" />
                </div>
                <div className="logo-info">
                  <h1 className="logo-title">Prestigia</h1>
                  <p className="logo-subtitle">Clinic & Spa</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav desktop-nav">
            <ul className="nav-list">
              <li><Link to="/" className="nav-link" onClick={closeMenu}>Accueil</Link></li>
              <li><Link to="/about" className="nav-link" onClick={closeMenu}>À propos</Link></li>
              <li><Link to="/services" className="nav-link" onClick={closeMenu}>Services</Link></li>
              <li><Link to="/procedures" className="nav-link" onClick={closeMenu}>Procédures</Link></li>
              <li><Link to="/gallery" className="nav-link" onClick={closeMenu}>Galerie</Link></li>
              <li><Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link></li>
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav mobile-nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <div className="mobile-nav-content">
            <ul className="nav-list">
              <li><Link to="/" className="nav-link" onClick={closeMenu}>Accueil</Link></li>
              <li><Link to="/about" className="nav-link" onClick={closeMenu}>À propos</Link></li>
              <li><Link to="/services" className="nav-link" onClick={closeMenu}>Services</Link></li>
              <li><Link to="/procedures" className="nav-link" onClick={closeMenu}>Procédures</Link></li>
              <li><Link to="/gallery" className="nav-link" onClick={closeMenu}>Galerie</Link></li>
              <li><Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link></li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;