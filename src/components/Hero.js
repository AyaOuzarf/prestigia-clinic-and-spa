import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';

import heroVideo from '../assets/vd/prsg.mp4';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content-row">

          {/* 📝 Partie gauche : texte */}
          <div className="hero-text">
            <h1 className="hero-title">Prestigia Clinic & Spa</h1>
            <p className="hero-description">
              Élégance, soins & bien-être réunis 🌿<br />
              <span className="location">📍Rue de Grenoble, Nador</span>
              <span className="appointment">📞 Sur rendez-vous</span>
            </p>
            <p className="hero-tagline">
              Découvrez l'art du bien-être dans un cadre luxueux et apaisant.
              Notre équipe d'experts vous accompagne vers une expérience de beauté
              et de détente incomparable.
            </p>
            <div className="cta-group">
              <Link to="/services" className="cta-button secondary">
                Nos Services
              </Link>
            </div>
          </div>

          {/* 🎥 Partie droite : vidéo encadrée */}
          <div className="hero-video-container">
            <div className="video-frame">
              <video
                src={heroVideo}
                autoPlay
                muted
                loop
                playsInline
                className="hero-video"
                onLoadedData={(e) => {
                  e.target.play();
                }}
                onEnded={(e) => {
                  e.target.currentTime = 0;
                  e.target.play();
                }}
              />
              <div className="video-overlay"></div>
            </div>
            
            {/* Badges décoratifs */}
            <div className="video-badges">
              <div className="badge excellence">Excellence</div>
              <div className="badge premium">Premium</div>
              <div className="badge wellness">Wellness</div>
            </div>
          </div>
        </div>
      </div>

      {/* Éléments décoratifs de fond */}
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