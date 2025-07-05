import React, { useState } from 'react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const images = [
    { id: 1, src: "/api/placeholder/300/300", category: "facial", title: "Soin du visage" },
    { id: 2, src: "/api/placeholder/300/300", category: "body", title: "Soin corporel" },
    { id: 3, src: "/api/placeholder/300/300", category: "spa", title: "Espace détente" },
    { id: 4, src: "/api/placeholder/300/300", category: "facial", title: "Traitement anti-âge" },
    { id: 5, src: "/api/placeholder/300/300", category: "body", title: "Massage relaxant" },
    { id: 6, src: "/api/placeholder/300/300", category: "spa", title: "Ambiance zen" },
    { id: 7, src: "/api/placeholder/300/300", category: "facial", title: "Nettoyage en profondeur" },
    { id: 8, src: "/api/placeholder/300/300", category: "body", title: "Gommage corporel" },
    { id: 9, src: "/api/placeholder/300/300", category: "spa", title: "Salle de relaxation" }
  ];

  const categories = [
    { id: 'all', name: 'Tout' },
    { id: 'facial', name: 'Soins du visage' },
    { id: 'body', name: 'Soins corporels' },
    { id: 'spa', name: 'Espace Spa' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <div className="gallery-page">
      <div className="container">
        <div className="page-header">
          <h1>Notre Galerie</h1>
          <p>Découvrez nos installations et nos soins en images</p>
        </div>
        
        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        <div className="gallery-grid">
          {filteredImages.map(image => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.title} />
              <div className="gallery-overlay">
                <h3>{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;