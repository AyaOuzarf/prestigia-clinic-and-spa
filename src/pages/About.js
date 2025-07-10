import React from 'react';
import '../styles/About.css';
import '../styles/App.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>À propos de nous</h1>
        <p>Découvrez notre histoire et notre passion pour votre bien-être</p>
      </div>

      {/* Section principale sans cadre, intégrée au style global */}
      <div className="about-main-section no-box">
        <div className="about-content-wrapper">
          <div className="about-left">
            <div className="decorative-elements">
              <div className="leaf-decoration"></div>
              <div className="abstract-shapes"></div>
            </div>
            <div className="content-text">
              <h2 className="section-title">Notre Mission</h2>
              <div className="feature-item">
                <p>
                  Notre mission est de vous offrir une expérience de bien-être exceptionnelle dans un environnement luxueux et apaisant. Nous nous engageons à utiliser les meilleures techniques et produits pour révéler votre beauté naturelle et vous faire sentir confiant et rayonnant.
                </p>
              </div>

              <h2 className="section-title">Notre Approche</h2>
              <div className="feature-item">
                <p>
                  Nous croyons en une approche holistique de la beauté qui prend en compte votre bien-être global. Nos traitements sont personnalisés selon vos besoins spécifiques, utilisant des techniques avancées et des produits de haute qualité pour des résultats durables et naturels.
                </p>
              </div>

              <h2 className="section-title">Notre Équipe</h2>
              <div className="feature-item">
                <p>
                  Notre équipe de professionnels qualifiés est dédiée à votre bien-être. 
                  Chaque membre apporte son expertise pour vous garantir une expérience 
                  exceptionnelle dans un cadre élégant et relaxant.
                </p>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default About;
