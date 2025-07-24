import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Services.css';
import '../styles/App.css';

const Services = () => {
  const [modalContent, setModalContent] = useState(null);
  const [activeCategory, setActiveCategory] = useState('soins-visage');
  const navigate = useNavigate();

  
  // Fonction utilitaire pour formater les prix longs (avec tirets)
  const isLongPrice = (price) => {
    return price.length > 12 || price.includes('–') || price.includes('Prix sur devis') || price.includes('À partir de');
  };

  // Services réels du salon - CORRIGÉS selon les images
  const servicesData = {
    'soins-visage': {
      title: 'Soins Visage Classiques',
      services: [
        { title: 'Soin basique Gold', price: '400 DH', description: 'Soin visage classique avec produits premium' },
        { title: 'Soin Hydra vitalité', price: '400 DH', description: 'Hydratation profonde et revitalisation' },
        { title: 'Modelage visage', price: '150 DH', description: 'Massage relaxant du visage' }
      ]
    },
    'hydrafacial': {
      title: 'Hydrafacial',
      services: [
        { title: 'Hydrafacial Signature', price: '650 DH', description: 'Traitement innovant 3 en 1' },
        { title: 'Hydrafacial Préstigia', price: '800 DH', description: 'Version premium avec sérum exclusif' },
        { title: 'Hydrafacial Diamond (Anti âge et collagène)', price: '1000 DH', description: 'Traitement anti-âge de luxe' }
      ]
    },
    'germaine-capuccini': {
      title: 'Soins Germaine de Capuccini',
      services: [
        { title: 'Royal Jelly', price: '750 DH', description: 'Soin nourrissant revitalisant et restaurant en profondeur. Royal Jelly augmente la résilience cutanée pour résister aux agressions et procure une bonne hydratation.' },
        { title: 'Hyaluronique', price: '800 DH', description: 'Hydratation profonde avec acide hyaluronique pour hydrater, repulper et booster votre peau.' },
        { title: 'Excel Therapy O2', price: '850 DH', description: 'Traitement qui agit de façon globale pour oxygéner la peau, renforcer les défenses naturelles.' },
        { title: 'Purexpert', price: '850 DH', description: 'Traitement antibactérien pour les peaux acnéiques, procurant une peau pure, uniforme, tout en resserrant les pores et irrégularités du teint.' },
        { title: 'Radiance C+ Vitamine C', price: '900 DH', description: 'Traitement anti-âge réparant qui améliore la qualité de la peau, procure une multi action intensive sur l\'éclat, la fermeté, la dépigmentation et les premières rides.' },
        { title: 'Timexpert Lift In', price: '1000 DH', description: 'Nouveau concept qui réunit 3 concepts de fermeté qui, comme un lifting, apporte un résultat global à base de 3 vecteurs de rajeunissement : relever, remplir et tendre.' },
        { title: 'Timexpert Rides Neo Age', price: '1000 DH', description: 'Conçu pour tout le pouvoir de ses ingrédients actifs pour procurer des résultats sans précédent dans la réduction des rides et amélioration de la densité de la peau.' },
        { title: 'Timexpert SNRS', price: '1300 DH', description: 'Le global anti-aging par excellence ce traitement combine la dernière génération de principes actifs lifitant et anti-rides pour restaurer, récupérer et combler la peau qui parvient à atténuer les signaux du vieillissement.' }
      ]
    },
    'cheveux-beaute': {
      title: 'Cheveux en Beauté',
      services: [
        { title: 'Brushing', price: '50 – 120 DH', description: 'Mise en forme professionnelle' },
        { title: 'Babyliss', price: 'À partir de 150 DH', description: 'Coiffage avec outils professionnels' },
        { title: 'Wavy', price: 'À partir de 250 DH', description: 'Ondulations naturelles' },
        { title: 'Frange/Pointes', price: '40/60 DH', description: 'Retouche précise' },
        { title: 'Coupe', price: '100 DH', description: 'Coupe personnalisée' },
        { title: 'Coupe+Brushing', price: '200 DH', description: 'Coupe complète avec brushing' },
        { title: 'Shampoing classique', price: '30 DH', description: 'Lavage basique' },
        { title: 'Shampoing classique + Masque classique', price: '60 DH', description: 'Soin hydratant' },
        { title: 'Shampoing spécifique + Masque spécifique', price: '90 DH', description: 'Soin adapté à votre type de cheveux' },
        { title: 'Lissage protéine', price: 'À partir de 1000 DH', description: 'Lissage longue durée' },
        { title: 'Coloration racines sans ammoniaque', price: 'À partir de 400 DH', description: 'Coloration douce et naturelle' },
        { title: 'Coloration sans ammoniaque', price: 'À partir de 500 DH', description: 'Coloration complète respectueuse' },
        { title: 'Mèches cheveux', price: 'À partir de 450 DH', description: 'Éclaircissements ciblés' },
        { title: 'Balayage', price: 'À partir de 800 DH', description: 'Technique moderne d\'éclaircissement' }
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
        { title: 'Soin Cheveux à l\'Or 18K', price: '400 – 650 DH', description: 'Soin luxueux avec or 18 carats' },
        { title: 'Soin Fino', price: '800 – 1000 DH', description: 'Soin haut de gamme japonais' }
      ]
    },
    'head-spa': {
      title: 'Head Spa',
      services: [
        { title: 'Head Spa', price: '300 DH', description: 'Détente du cuir chevelu' },
        { title: 'Head Spa + Soin cheveux + Brushing', price: '600 DH', description: 'Formule complète détente et soin' },
        { title: 'Head Spa + Massage + Brushing', price: '600 DH', description: 'Relaxation totale avec massage corporel' },
        { title: 'Head Spa + Soin éclat visage + LED thérapie', price: '800 DH', description: 'Soin global beauté et bien-être' },
        { title: 'Head Spa Préstigia', price: '1000 DH', description: 'Soin cheveux + Massage corporel + Brushing - Formule premium' }
      ]
    },
    'massages': {
      title: 'Massages',
      services: [
        { title: 'Massage relaxant 45min', price: '300 DH', description: 'Détente profonde et décontraction musculaire' },
        { title: 'Massage relaxant 60min', price: '350 DH', description: 'Relaxation complète corps et esprit' },
        { title: 'Massage Medical therapy', price: '500 DH', description: 'Massage thérapeutique spécialisé' },
        { title: 'Massage tonique 60min', price: '450 DH', description: 'Massage stimulant et revitalisant' },
        { title: 'Massage Suédois', price: '450 DH', description: 'Technique traditionnelle nordique' },
        { title: 'Massage Sportif', price: '500 DH', description: 'Récupération et préparation sportive' },
        { title: 'Massage Thaïlandais', price: '500 DH', description: 'Massage traditionnel oriental' },
        { title: 'Massage aux pierres chaudes', price: '400 DH', description: 'Détente profonde par la chaleur' },
        { title: 'Massage aux pochons', price: '400 DH', description: 'Massage aux herbes aromatiques' }
      ]
    },
    'minceur': {
      title: 'Soins Minceur & Bien-être',
      services: [
        { title: 'Lipocavitation', price: '300 – 400 DH', description: 'Ultrasons ciblés pour détruire les graisses' },
        { title: 'Maderothérapie', price: '300 – 600 DH', description: 'Massage avec instruments en bois pour remodeler' },
        { title: 'Pressothérapie', price: '300 – 400 DH', description: 'Drainage par bottes gonflables, anti-cellulite' },
        { title: 'Forfait 5 séances Lipocavitation', price: '-10%', description: 'Réduction sur forfait de 5 séances' },
        { title: 'Forfait 5 séances Maderothérapie', price: '-10%', description: 'Réduction sur forfait de 5 séances' },
        { title: 'Forfait 5 séances Pressothérapie', price: '-10%', description: 'Réduction sur forfait de 5 séances' },
        { title: 'Pack Complet Minceur (toutes techniques)', price: 'Sur devis', description: 'Combinaison personnalisée des 3 techniques' }
      ]
    },
    'corps': {
      title: 'Soins Corps',
      services: [
        { title: 'Maillot classique', price: '500 DH', description: 'Épilation zone intime basique' },
        { title: 'Maillot brésilien', price: '1200 DH', description: 'Épilation intégrale à la brésilienne' },
        { title: 'Maillot intégral SIF inclus', price: '1400 DH', description: 'Épilation complète zone intime' },
        { title: 'Aisselles', price: '500 DH', description: 'Épilation sous les bras' },
        { title: 'Avant-bras', price: '650 DH', description: 'Épilation avant-bras' },
        { title: 'Bras entier', price: '1000 DH', description: 'Épilation bras complets' },
        { title: 'Mains', price: '350 DH', description: 'Épilation des mains' },
        { title: 'Doigts', price: '200 DH', description: 'Épilation des doigts' },
        { title: 'Ligne médiane du ventre', price: '250 DH', description: 'Épilation ligne abdominale' },
        { title: 'Fesses', price: '800 DH', description: 'Épilation des fesses' },
        { title: 'Cuisses', price: '800 DH', description: 'Épilation des cuisses' },
        { title: '1/2 jambes', price: '800 DH', description: 'Épilation demi-jambes' },
        { title: 'Jambes complètes', price: '1400 DH', description: 'Épilation jambes entières' },
        { title: 'Bas du dos', price: '700 DH', description: 'Épilation bas du dos' },
        { title: 'Aréoles des seins', price: '350 DH', description: 'Épilation zone délicate' },
        { title: 'Dos entier', price: '1600 DH', description: 'Épilation complète du dos' },
        { title: 'Ventre', price: '600 DH', description: 'Épilation du ventre' },
        { title: 'Nuque', price: '700 DH', description: 'Épilation de la nuque' },
        { title: 'Torse', price: '700 DH', description: 'Épilation du torse' },
        { title: 'Bas du ventre', price: '300 DH', description: 'Épilation bas-ventre' }
      ]
    },
    'epilation-laser': {
      title: 'Épilation au Laser',
      services: [
        { title: 'Pack 1: Jambes complètes + Aisselles + Maillot intégral', price: '2500 DH', description: 'Formule complète zones principales' },
        { title: 'Pack 2: Aisselles + Maillot intégral', price: '1500 DH', description: 'Zones essentielles' },
        { title: 'Pack 3: Avant-bras + Aisselle + Maillot intégral', price: '1700 DH', description: 'Formule bras et zones intimes' },
        { title: 'Pack 4: Jambes complètes + Bras entier + Duvet', price: '2300 DH', description: 'Formule membres + visage' },
        { title: 'Pack 5: Aisselles + Demi-jambe + Maillot classique + Duvet', price: '1750 DH', description: 'Formule équilibrée' },
        { title: 'Pack 6: Jambe complètes + Maillot intégral + Aisselles + Avant-bras', price: '2950 DH', description: 'Formule la plus complète' }
      ]
    },
    'visage-epilation': {
      title: 'Épilation Visage',
      services: [
        { title: '1 zone', price: '250 DH', description: 'Une zone du visage au choix' },
        { title: '2 zones', price: '400 DH', description: 'Deux zones du visage' },
        { title: '3 zones', price: '600 DH', description: 'Trois zones du visage' },
        { title: 'Forfait visage entier', price: '800 DH', description: 'Épilation complète du visage' }
      ]
    },
    'beaute-mains': {
      title: 'Beauté des Mains',
      services: [
        { title: 'Manucure sèche', price: '60 DH', description: 'Soin rapide et efficace' },
        { title: 'Manucure Spa Classique (sans pose vernis)', price: '160 DH', description: 'Soin complet sans vernis' },
        { title: 'Manucure de niche', price: '250 DH', description: 'Soin premium personnalisé' },
        { title: 'Manucure Préstigia', price: '350 DH', description: 'Soin luxueux exclusif' },
        { title: 'Bain paraffine', price: '50 DH', description: 'Soin hydratant intensif' },
        { title: 'Pose vernis semi-permanent renforcement', price: '200 DH', description: 'Tenue longue durée avec renforcement' },
        { title: 'Pose vernis semi-permanent french', price: '250 DH', description: 'French manucure semi-permanente' },
        { title: 'Pose vernis semi-permanent gel bottle', price: '230 DH', description: 'Semi-permanent avec renfort gel' },
        { title: 'Gel', price: '400 DH', description: 'Renforcement en gel' },
        { title: 'Gel semi-permanent', price: '500 DH', description: 'Gel avec couleur longue durée' },
        { title: 'BIAB gel bottle', price: '350 DH', description: 'Builder In A Bottle' },
        { title: 'Pose vernis halal long stay mains', price: '100 DH', description: 'Vernis halal longue tenue' },
        { title: 'Pose vernis halal long stay pied', price: '150 DH', description: 'Vernis halal longue tenue pieds' },
        { title: 'BIAB avec capsule', price: '500 DH', description: 'Extension avec BIAB' },
        { title: 'BIAB french avec capsule', price: '550 DH', description: 'French avec extension BIAB' },
        { title: 'Remplissage', price: '300 DH', description: 'Remplissage pour gel ou BIAB' },
        { title: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Pose dongles avec vernis longue tenue' },
        { title: 'Faux ongles +semi-permanent french', price: '350 DH', description: 'Version french avec vernis longue tenue' },
        { title: 'Dépose vernis semi-permanent', price: '50 DH', description: 'Retrait du vernis semi-permanent' },
        { title: 'Dépose acrylique - gel', price: '100 DH', description: 'Retrait complet gel/acrylique' },
        { title: 'Design', price: '10-20 DH', description: 'Décorations artistiques des ongles' },
        { title: 'Effet chrome', price: '120 DH', description: 'Effet métallique brillant' },
        { title: 'Cat-eye', price: '120 DH', description: 'Effet magnétique oeil-de-chat' }
      ]
    },
    'beaute-pieds': {
      title: 'Beauté des Pieds',
      services: [
        { title: 'Pédicure Spa Classique (sans pose vernis)', price: '200 DH', description: 'Soin complet sans vernis' },
        { title: 'Pédicure de niche', price: '350 DH', description: 'Soin premium personnalisé' },
        { title: 'Pédicure de Préstigia', price: '450 DH', description: 'Soin luxueux exclusif' },
        { title: 'Pédicure médicale', price: '50 DH', description: 'Soin thérapeutique spécialisé' },
        { title: 'Bain paraffine', price: '50 DH', description: 'Soin hydratant intensif' },
        { title: 'Pose vernis semi-permanent', price: '220 DH', description: 'Tenue longue durée pieds' },
        { title: 'Pose vernis classique pieds', price: '80 DH', description: 'Vernis traditionnel' },
        { title: 'Gel', price: '450 DH', description: 'Renforcement en gel pour pieds' },
        { title: 'Gel semi-permanent', price: '550 DH', description: 'Gel avec couleur longue durée pour pieds' },
        { title: 'BIAB avec capsule', price: '450 DH', description: 'Extension BIAB pour pieds' },
        { title: 'BIAB french avec capsule', price: '500 DH', description: 'French avec extension BIAB' },
        { title: 'Remplissage', price: '350 DH', description: 'Remplissage pour gel ou BIAB pieds' },
        { title: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Faux ongles avec vernis longue tenue' },
        { title: 'Dépose des faux ongles - gel', price: '100 DH', description: 'Retrait des faux ongles en gel' },
        { title: 'Dépose semi-permanent', price: '50 DH', description: 'Retrait du semi-permanent pieds' }
      ]
    },
    'maquillage': {
      title: 'Beauté & Maquillage',
      services: [
        { title: 'Maquillage de jour', price: '400 DH', description: 'Maquillage naturel et élégant' },
        { title: 'Maquillage soirée', price: '500 DH', description: 'Look glamour pour événements' },
        { title: 'Rehaussement de cils avec coloration', price: '500 DH', description: 'Effet mascara permanent' },
        { title: 'Browlift avec coloration', price: '500 DH', description: 'Restructuration des sourcils' },
        { title: 'Coloration sourcils bio', price: '100 DH', description: 'Teinture professionnelle naturelle' }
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
               {servicesData[category].title}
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
      {
        title: 'Forfait Minceur 5 séances',
        desc: [
          'Au choix parmi nos 3 techniques avec',
          '-10% de réduction'
        ],
        price: 'Économisez jusqu\'à 10%'
      },
      {
        title: 'Réductions Épilation Laser',
        desc: [
          '2 zones: -6% | 3 zones: -11%',
          '4 zones: -16% | 5 zones: -22% | 6 zones: -26%'
        ],
        price: 'Jusqu\'à -26%'
      }
    ].map((offer, i) => (
      <div className="offer-card" key={i}>
        <h3>{offer.title}</h3>

        <p>
          {offer.desc.map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
        </p>

        <span className="offer-price">{offer.price}</span>
        <br />

        <div className="modal-actions">
          <button
            className="book-btn"
            onClick={() => handleReserve(offer.title)} // Utilise offer.title ici
          >
            Réserver maintenant
          </button>
            </div>
          </div>
        ))}
      </div>

  <div className="laser-promotion">
    <br />
    <p>
      <strong>🎯 Promotion Épilation Laser:</strong> À l'achat de 3 séances
      bénéficiez de 2 séances gratuites!
    </p>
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