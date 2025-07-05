import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';



const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Prestigia Clinic & Spa
            </h1>
            <p className="hero-description">
              Élégance, soins & bien-être réunis 🌿
              <br />
              <span className="location">📍 Nador</span>
              <span className="appointment">📞 Sur rendez-vous</span>
            </p>
            <p className="hero-tagline">
              Découvrez l'art du bien-être dans un cadre luxueux et apaisant. 
              Notre équipe d'experts vous accompagne vers une expérience de beauté 
              et de détente incomparable.
            </p>
            <div className="cta-group">
              <Link to="/contact" className="cta-button primary">
                Prendre Rendez-Vous
              </Link>
              <Link to="/services" className="cta-button secondary">
                Nos Services
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <div className="logo-showcase">
                <img 
                  src="'../assets/images/logo.png'" 
                  alt="Prestigia Clinic & Spa Logo" 
                  className="logo-image"
                />
                <div className="logo-glow"></div>
              </div>
              <div className="decorative-elements">
                <div className="mandala-pattern"></div>
                <div className="luxury-badges">
                 
                </div>
                <div className="floating-leaves">
                  <div className="leaf leaf-1">🌿</div>
                  <div className="leaf leaf-2">🌿</div>
                  <div className="leaf leaf-3">🌿</div>
                </div>
              </div>
            </div>
          </div>
        </div>
       
      </div>
      <div className="hero-background">
        <div className="background-shapes">
          <div className="shape-circle golden"></div>
          <div className="shape-blob elegant"></div>
          <div className="mandala-bg"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;