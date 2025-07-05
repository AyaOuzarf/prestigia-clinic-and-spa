import React from 'react';
import Hero from '../components/Hero';

const Home = () => {
  return (
    <div className="home">
      <Hero />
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