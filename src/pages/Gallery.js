// Import des modules nécessaires
import React, { useState } from 'react';
import '../styles/Gallery.css'; // Styles spécifiques à la galerie
import '../styles/App.css';     // Styles globaux de l'application

// Importation des images utilisées dans la galerie
import img14 from '../assets/images/14.jpeg';
import img2a from '../assets/images/2a.jpeg';
import img3b from '../assets/images/3b.jpeg';
import img4a from '../assets/images/4a.jpeg';
import img5a from '../assets/images/5a.jpeg';
import img6a from '../assets/images/6a.jpeg';
import img7 from '../assets/images/7.jpeg';
import img8a from '../assets/images/8a.jpeg';
import img9a from '../assets/images/9a.jpeg';
import img10a from '../assets/images/10a.jpeg';
import img11a from '../assets/images/in.JPG';
import img15 from '../assets/images/15.jpeg';
import img13a from '../assets/images/13a.jpeg';
import img14a from '../assets/images/14a.jpeg';
import img15a from '../assets/images/15a.jpeg';

const Gallery = () => {
  // État local pour stocker la catégorie sélectionnée (par défaut : 'all')
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Tableau contenant toutes les images à afficher avec leurs métadonnées
  const images = [
    { id: 1, src: img14, category: "facial", title: "Hydrafacial Signature" },
    { id: 2, src: img2a, category: "minceur", title: "Lipocavitation" },
    { id: 3, src: img3b, category: "spa", title: "Head Spa Préstigia" },
    { id: 4, src: img4a, category: "facial", title: "Soin Timexpert Anti-âge" },
    { id: 5, src: img5a, category: "massage", title: "Massage aux pierres chaudes" },
    { id: 6, src: img6a, category: "spa", title: "Ambiance relaxante" },
    { id: 7, src: img7, category: "cheveux", title: "Soin K18 réparateur" },
    { id: 8, src: img8a, category: "minceur", title: "Maderothérapie" },
    { id: 9, src: img9a, category: "ongles", title: "Manucure Préstigia" },
    { id: 10, src: img10a, category: "massage", title: "Massage Thaïlandais" },
    { id: 11, src: img11a, category: "spa", title: "Espace détente" },
    { id: 12, src: img15, category: "facial", title: "Soin Royal Jelly" },
    { id: 13, src: img13a, category: "minceur", title: "Pressothérapie" },
    { id: 14, src: img14a, category: "ongles", title: "Pédicure médicale" },
    { id: 15, src: img15a, category: "cheveux", title: "Soin Olaplex" }
  ];

  // Liste des catégories pour les boutons de filtre
  const categories = [
    { id: 'all', name: 'Tout' },
    { id: 'facial', name: 'Soins Visage' },
    { id: 'cheveux', name: 'Soins Cheveux' },
    { id: 'ongles', name: 'Beauté des Ongles' },
    { id: 'minceur', name: 'Soins Minceur' },
    { id: 'massage', name: 'Massages' },
    { id: 'spa', name: 'Spa & Détente' }
  ];

  // Filtrage des images selon la catégorie sélectionnée
  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <div className="gallery-page">
      <div className="container">
        {/* En-tête de la page galerie */}
        <div className="page-header">
          <h1>Notre Galerie</h1>
          <p>Découvrez nos soins de beauté premium et notre ambiance raffinée</p>
        </div>

        {/* Filtres de catégories */}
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

        {/* Grille d’images filtrées */}
        <div className="gallery-grid">
          {filteredImages.map(image => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.title} />
              {/* Superposition au survol avec le titre du soin */}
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
