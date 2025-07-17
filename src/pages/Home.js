import React from 'react';
import Hero from '../components/Hero';
import About from '../pages/About'; // ← import de la page About
import Gallery from './Gallery';

const Home = () => {
  return (
    <div className="home">
      <Hero />

      {/* Section À propos juste après le Hero */}
      <About />
      <Gallery/>

      {/* Ici vous pouvez ajouter d'autres sections comme :
          - Section services
          - Section témoignages
          - Section équipe
          - etc.
      */}
    </div>
  );
};

export default Home;
