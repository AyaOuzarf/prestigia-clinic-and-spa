import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Services.css';
import '../styles/App.css';

const Services = () => {
  const [modalContent, setModalContent] = useState(null);
  const [activeCategory, setActiveCategory] = useState('soins-visage');
  const navigate = useNavigate();

  // Fonction utilitaire pour gérer les prix longs
  const formatPrice = (price) => {
    // Si le prix contient un tiret, on peut le formater sur plusieurs lignes
    if (price.includes('–')) {
      return price.replace(' – ', '\n');
    }
    return price;
  };

  // Fonction pour déterminer si un prix est long
  const isLongPrice = (price) => {
    return price.length > 12 || price.includes('–') || price.includes('Prix sur devis');
  };

  // Services réels du salon
  const servicesData = {
    'soins-visage': {
      title: 'Soins Visage',
      
      services: [
        { title: 'Soin basique Gold', price: '400 DH', description: 'Soin visage classique avec produits premium' },
        { title: 'Soin Hydra vitalité', price: '400 DH', description: 'Hydratation profonde et revitalisation' },
        { title: 'Modelage visage', price: '150 DH', description: 'Massage relaxant du visage' },
        { title: 'Hydrafacial Signature', price: '650 DH', description: 'Traitement innovant 3 en 1' },
        { title: 'Hydrafacial Préstigia', price: '800 DH', description: 'Version premium avec sérum exclusif' },
        { title: 'Hydrafacial Diamond "Anti âge et collagène"', price: '1000 DH', description: 'Traitement anti-âge de luxe' }
      ]
    },
    'germaine-capuccini': {
      title: 'Soins Germaine de Capuccini',
      
      services: [
        { title: 'Royal Jelly', price: 'Prix sur devis', description: 'Soin nourrissant et revitalisant profond' },
        { title: 'Hyaluronique', price: 'Prix sur devis', description: 'Hydratation profonde avec acide hyaluronique' },
        { title: 'Excel Therapy O2', price: 'Prix sur devis', description: 'Traitement oxygénant global anti-âge' },
        { title: 'Purexpert', price: 'Prix sur devis', description: 'Traitement antibactérien pour peaux acnéiques' },
        { title: 'Radiance C+ Vitamine C', price: 'Prix sur devis', description: 'Traitement anti-âge réparant l\'éclat' },
        { title: 'Timexpert Lift In', price: '1000 DH', description: 'Concept lifting : Relever, Remplir et Tendre' },
        { title: 'Timexpert Rides Neo Age', price: '1000 DH', description: 'Réduction des rides et amélioration de la densité' },
        { title: 'Timexpert SNRS', price: 'Prix sur devis', description: 'Traitement anti-âge global innovant' }
      ]
    },
    'soins-cheveux': {
      title: 'Soins Cheveux Professionnels',
      
      services: [
        { title: 'K18', price: '450 – 750 DH', description: 'Réparateur profond, soin premium très demandé' },
        { title: 'Olaplex (3 étapes)', price: '400 – 650 DH', description: 'Réputé pour renforcer et protéger les cheveux' },
        { title: 'Nashi Argan', price: '350 – 550 DH', description: 'Soin nourrissant et fortifiant' },
        { title: 'Aminoplex', price: '300 – 600 DH', description: 'Soin à base d\'acides aminés pour cheveux fragiles' },
        { title: 'Filler Therapy Nashi', price: '400 – 600 DH', description: 'Soin combleur pour cheveux secs et cassants' },
        { title: 'Soin Wella Ultimate Repair', price: '650 – 800 DH', description: 'Soin réparateur intense' },
        { title: 'Soin Cheveux à l\'Or 18K', price: '400 – 650 DH', description: 'Soin luxueux avec or 18 carats' }
      ]
    },
    'head-spa': {
      title: 'Head Spa Préstigia',
      
      services: [
        { title: 'Forfait Complet Head Spa', price: '1000 DH', description: 'Soin cheveux + Massage corporel + Brushing' },
        { title: 'Head Spa 30 minutes', price: 'Sur devis', description: 'Version express (détente cuir chevelu + massage épaules/nuque)' },
        { title: 'Head Spa 45 minutes', price: 'Sur devis', description: 'Version standard (nettoyage, gommage, massage profond, sérum)' },
        { title: 'Head Spa 60 minutes', price: 'Sur devis', description: 'Version complète (longueurs, serviette chaude, aromathérapie)' }
      ]
    },
    'massages': {
      title: 'Massages Thérapeutiques',
      
      services: [
        { title: 'Massage relaxant 45min', price: '300 DH', description: 'Détente profonde et décontraction musculaire' },
        { title: 'Massage relaxant 60min', price: '350 DH', description: 'Relaxation complète corps et esprit' },
        { title: 'Massage Medical therapy', price: '500 DH', description: 'Massage thérapeutique spécialisé' },
        { title: 'Massage tonique 60min', price: '450 DH', description: 'Massage stimulant et revitalisant' },
        { title: 'Massage Suédois', price: '450 DH', description: 'Technique traditionnelle nordique' },
        { title: 'Massage Sportif', price: '500 DH', description: 'Récupération et préparation sportive' },
        { title: 'Massage Thaïlandais', price: '500 DH', description: 'Massage traditionnel oriental' },
        { title: 'Massage aux pierres chaudes', price: '600 DH', description: 'Détente profonde par la chaleur' },
        { title: 'Massage aux pochons', price: '400 DH', description: 'Massage aux herbes aromatiques' }
      ]
    },
    'minceur': {
  title: 'Soins Minceur & Bien-être',
  services: [
    { title: 'Lipocavitation', price: '300 – 400 DH', description: 'Ultrasons ciblés pour détruire les graisses' },
    { title: 'Maderothérapie', price: '300 – 600 DH', description: 'Massage avec instruments en bois pour remodeler' },
    { title: 'Pressothérapie', price: '300 – 400 DH', description: 'Drainage par bottes gonflables, anti-cellulite' },
    { title: 'Forfait 5 séances (chaque technique)', price: '-10%', description: 'Réduction sur forfait de 5 séances' },
    { title: 'Pack Complet Minceur (1 séance)', price: '750 DH', description: 'Combinaison des 3 techniques' },
    { title: 'Pack Complet Minceur (2 séances)', price: '800 DH', description: '2 séances combinées' },
    { title: 'Pack Complet Minceur (3 séances)', price: '850 DH', description: '3 séances combinées' },
    { title: 'Pack Complet Minceur (4 séances)', price: '850 DH', description: '4 séances combinées' },
    { title: 'Pack Complet Minceur (5 séances)', price: '900 DH', description: 'Cure complète minceur' },
    { title: 'Pack Complet Minceur (Séance finale)', price: '1300 DH', description: 'Séance de clôture intensive' }
  ]
},

    'beaute-mains': {
  title: 'Beauté des Mains',
  services: [
    { title: 'Manucure Spa Classique', price: '150 DH', description: 'Sans pose vernis, soin complet' },
    { title: 'Manucure sèche', price: '60 DH', description: 'Soin rapide et efficace' },
    { title: 'Manucure de niche', price: '250 DH', description: 'Soin premium personnalisé' },
    { title: 'Manucure de niche +', price: '170 DH', description: 'Version améliorée de la manucure de niche' },
    { title: 'Manucure Préstigia', price: '350 DH', description: 'Soin luxueux exclusif' },
    { title: 'Pose vernis semi-permanent', price: '200 DH', description: 'Tenue longue durée' },
    { title: 'Pose vernis semi-permanent french', price: '250 DH', description: 'French manucure semi-permanente' },
    { title: 'Gel', price: '450 DH', description: 'Renforcement en gel' },
    { title: 'Gel semi-permanent', price: '500 DH', description: 'Gel avec couleur longue durée' },
    { title: 'BIAB', price: '350 DH', description: 'Builder In A Bottle' },
    { title: 'BIAB avec capsule', price: '400 DH', description: 'Extension avec BIAB' },
    { title: 'BIAB french avec capsule', price: '550 DH', description: 'French avec extension BIAB' },
    { title: 'Remplissage', price: '350 DH', description: 'Remplissage pour gel ou BIAB' },
    { title: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Pose d’ongles avec vernis longue tenue' },
    { title: 'Faux ongles + semi-permanent french', price: '350 DH', description: 'Version french avec vernis longue tenue' },
    { title: 'Dépose vernis semi-permanent', price: '50 DH', description: 'Retrait du vernis semi-permanent' },
    { title: 'Dépose acrylique - gel', price: '100 DH', description: 'Retrait complet gel/acrylique' },
    { title: 'Design', price: '10 – 20 DH', description: 'Décorations artistiques des ongles' },
    { title: 'Effet chrome', price: '120 DH', description: 'Effet métallique brillant' },
    { title: 'Cat-eye', price: '120 DH', description: 'Effet magnétique oeil-de-chat' },
    { title: 'Pose Vernis Halal Long Stay (Mains)', price: '100 DH', description: 'Vernis halal longue tenue' }
  ]
},
'beaute-pieds': {
  title: 'Beauté des Pieds',
  services: [
    { title: 'Pédicure Spa Classique', price: '200 DH', description: 'Sans pose vernis, soin complet' },
    { title: 'Pédicure de niche', price: '450 DH', description: 'Soin premium personnalisé' },
    { title: 'Pédicure de niche +', price: '500 DH', description: 'Version améliorée de la pédicure de niche' },
    { title: 'Pédicure médicale', price: '500 DH', description: 'Soin thérapeutique spécialisé' },
    { title: 'Pédicure Préstigia', price: '450 DH', description: 'Soin luxueux exclusif' },
    { title: 'Pose vernis semi-permanent', price: '200 DH', description: 'Tenue longue durée pieds' },
    { title: 'Pose vernis classique Pieds', price: '60 DH', description: 'Vernis traditionnel' },
    { title: 'Gel pieds', price: '450 DH', description: 'Renforcement en gel pour pieds' },
    { title: 'Gel semi-permanent', price: '500 DH', description: 'Gel avec couleur longue durée pour pieds' },
    { title: 'BIAB avec capsule pieds', price: '450 DH', description: 'Extension BIAB pour pieds' },
    { title: 'BIAB french avec capsule pieds', price: '500 DH', description: 'French avec extension BIAB' },
    { title: 'Remplissage', price: '300 DH', description: 'Remplissage pour gel ou BIAB pieds' },
    { title: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Faux ongles avec vernis longue tenue' },
    { title: 'Dépose des faux ongles - gel', price: '100 DH', description: 'Retrait des faux ongles en gel' },
    { title: 'Dépose semi-permanent', price: '50 DH', description: 'Retrait du semi-permanent pieds' },
    { title: 'Bain paraffine pieds', price: '50 DH', description: 'Soin hydratant intensif' },
    { title: 'Pose Vernis Halal Long Stay (Pieds)', price: '150 DH', description: 'Vernis halal longue tenue' }
  ]
},

    'maquillage': {
      title: 'Maquillage & Beauty',
      
      services: [
        { title: 'Maquillage de jour', price: '400 DH', description: 'Maquillage naturel et élégant' },
        { title: 'Maquillage soirée', price: '500 DH', description: 'Look glamour pour événements' },
        { title: 'Rehaussement de cils avec coloration', price: '500 DH', description: 'Effet mascara permanent' },
        { title: 'Browlift avec coloration', price: '500 DH', description: 'Restructuration des sourcils' },
        { title: 'Coloration sourcils', price: '100 DH', description: 'Teinture professionnelle' }
      ]
    }
  };

  const categories = Object.keys(servicesData);

  const showDetails = (service) => {
    setModalContent(service);
  };

  const closeModal = () => setModalContent(null);

  const handleReserve = (serviceTitle) => {
    navigate('/contact', {
      state: {
        service: serviceTitle
      }
    });
  };

  // Fonction pour rendre le prix avec gestion des tirets
  const renderPrice = (price) => {
    if (price.includes('–')) {
      const parts = price.split('–');
      return (
        <div className="service-price-wrapper">
          <span className="price-part">{parts[0].trim()}</span>
          <span className="price-part">{parts[1].trim()}</span>
        </div>
      );
    }
    return (
      <span className={`service-price ${isLongPrice(price) ? 'long-price' : ''}`}>
        {price}
      </span>
    );
  };

  return (
    <div className="services-page">
      <div className="container">
        <div className="page-header">
          <div className="decorative-left"></div>
          <h1>Nos Services Premium</h1>
          <p>Découvrez notre gamme complète de soins professionnels pour votre beauté et bien-être</p>
        </div>

        {/* Navigation par catégories */}
        <div className="categories-nav">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {servicesData[category].icon} {servicesData[category].title}
            </button>
          ))}
        </div>

        {/* Services */}
        <div className="services-section">
          <div className="service-column">
            <h2 className="service-section-title">
              {servicesData[activeCategory].icon} {servicesData[activeCategory].title}
            </h2>
            <div className="services-grid">
              {servicesData[activeCategory].services.map((service, index) => (
                <div key={index} className="service-card">
                  <div className="service-header">
                    <h3 className="service-title">{service.title}</h3>
                    {renderPrice(service.price)}
                  </div>
                  <p className="service-description">{service.description}</p>
                  <div className="service-buttons">
                    <button
                      className="detail-btn"
                      onClick={() => showDetails(service)}
                    >
                      Voir détails
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Forfaits Spéciaux */}
        <div className="special-offers">
          <h2>🎁 Forfaits Spéciaux</h2>
          <div className="offers-grid">
            {[
              { title: 'Forfait Minceur', desc: '5 séances au choix avec -10% de réduction', price: 'Économisez jusqu\'à 300 DH' },
              { title: 'Head Spa Complet', desc: 'Soin cheveux + Massage + Brushing', price: '1000 DH' },
              { title: 'Beauté Complète', desc: 'Manucure + Pédicure + Soin visage', price: 'Sur devis' }
            ].map((offer, i) => (
              <div className="offer-card" key={i}>
                <h3>{offer.title}</h3>
                <p>{offer.desc}</p>
                
                <span className="offer-price">{offer.price}</span>
                <br></br>
                <button
                  className="book-btn"
                  onClick={() => handleReserve(offer.title)}
                >
                  
                  Réserver maintenant
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pourquoi nous choisir */}
        <div className="why-choose-us-section">
          <div className="why-choose-content">
            <div className="why-choose-left">
              <h2 className="section-title">Pourquoi Notre Salon ?</h2>
              <div className="feature-item">
                <h3>🏆 Expertise Reconnue</h3>
                <p>Nos professionnels sont formés aux dernières techniques et suivent régulièrement des formations pour vous offrir des soins de qualité supérieure.</p>
              </div>
              <div className="feature-item">
                <h3>✨ Produits Premium</h3>
                <p>Nous travaillons exclusivement avec des marques haut de gamme comme Germaine de Capuccini, K18, Olaplex, et Nashi Argan pour garantir des résultats exceptionnels.</p>
              </div>
              <div className="feature-item">
                <h3>🌿 Soins Halal Disponibles</h3>
                <p>Nous proposons des vernis halal longue tenue pour respecter vos convictions religieuses tout en prenant soin de votre beauté.</p>
              </div>
              <div className="feature-item">
                <h3>💎 Équipements Modernes</h3>
                <p>Hydrafacial, Head Spa, techniques de minceur avancées... Nous investissons dans les dernières technologies pour votre bien-être.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal détails */}
      {modalContent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <h2>{modalContent.title}</h2>
            <div className="modal-price">{modalContent.price}</div>
            <p className="modal-description">{modalContent.description}</p>
            <div className="modal-info">
              <h3>Informations complémentaires :</h3>
              <ul>
                <li>Produits professionnels haut de gamme</li>
                <li>Personnalisation selon votre type de peau/cheveux</li>
                <li>Conseils d'entretien inclus</li>
                <li>Environnement relaxant et hygiénique</li>
                <li>Équipe formée et expérimentée</li>
              </ul>
            </div>
            <div className="modal-actions">
              <button
                className="book-btn"
                onClick={() => handleReserve(modalContent.title)}
              >
                Réserver maintenant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;