import React, { useState } from 'react';

const Services = () => {
  const [modalContent, setModalContent] = useState(null);

  const servicesLeft = [
    { title: "Soin Luxe hydracure", price: "700 DH" },
    { title: "Soin anti-imperfection radiance", price: "700 DH" },
    { title: "Soin booster de lumière vitamine C", price: "900 DH" },
    { title: "Soin revitalisant oxygène", price: "700 DH" },
    { title: "Soin élixir anti-âge et relâchement", price: "1000 DH" },
    { title: "Soin lifting rajeunissant", price: "900 DH" },
    { title: "Soin gold 18K anti-taches", price: "1000 DH" }
  ];

  const servicesRight = [
    { title: "Massage relaxant (45 Minutes)", price: "250 DH" },
    { title: "Massage relaxant (60 Minutes)", price: "300 DH" },
    { title: "Massage tonique (45 Minutes)", price: "200 DH" },
    { title: "Massage tonique (60 Minutes)", price: "300 DH" },
    { title: "Réflexologie", price: "150 DH" },
    { title: "Massage aux pochons", price: "400 DH" },
    { title: "Massage aux pierres chaudes", price: "400 DH" }
  ];

  // Nouveaux services ajoutés
  const servicesBodyCare = [
    { title: "Gommage corps oriental au savon noir", price: "350 DH" },
    { title: "Enveloppement corps detox argile verte", price: "450 DH" },
    { title: "Soin corps hydratant à l'huile d'argan", price: "300 DH" },
    { title: "Gommage corps exfoliant au sel de mer", price: "320 DH" },
    { title: "Soin corps raffermissant anti-cellulite", price: "500 DH" }
  ];

  const servicesWellness = [
    { title: "Séance de hammam traditionnel", price: "200 DH" },
    { title: "Bain de vapeur aux huiles essentielles", price: "180 DH" },
    { title: "Thérapie par les couleurs (chromothérapie)", price: "250 DH" },
    { title: "Séance de relaxation guidée", price: "150 DH" },
    { title: "Soin énergétique aux cristaux", price: "300 DH" }
  ];

  const getServiceDetails = (title) => {
    const detailsMap = {
      // Soins visage
      "Soin Luxe hydracure": [
        "Nettoyage en profondeur avec lotion micellaire",
        "Peeling physique aux enzymes de fruits",
        "Extraction des comédons et points noirs",
        "Masque hydratant à l'acide hyaluronique",
        "Massage facial relaxant et drainage lymphatique"
      ],
      "Soin anti-imperfection radiance": [
        "Nettoyage purifiant aux actifs antibactériens",
        "Peeling chimique doux à l'acide salicylique",
        "Extraction des impuretés et désincrustation",
        "Ampoule purifiante à la niacinamide",
        "Masque LED bleu anti-imperfections"
      ],
      "Soin booster de lumière vitamine C": [
        "Nettoyage doux préparatoire",
        "Peeling enzymatique éclat",
        "Sérum vitamine C concentré 20%",
        "Massage anti-âge stimulant",
        "Masque illuminateur et anti-oxydant"
      ],
      "Soin revitalisant oxygène": [
        "Nettoyage oxygénant profond",
        "Peeling à l'oxygène actif",
        "Diffusion d'oxygène pur sous pression",
        "Sérum revitalisant aux peptides",
        "Masque hydrogel repulpant"
      ],
      "Soin élixir anti-âge et relâchement": [
        "Nettoyage anti-âge aux actifs raffermissants",
        "Peeling régénérant aux acides de fruits",
        "Sérum lifting aux peptides biomimétiques",
        "Massage tenseur et raffermissant",
        "Masque collagène haute performance"
      ],
      "Soin lifting rajeunissant": [
        "Nettoyage préparatoire énergisant",
        "Peeling rajeunissant aux glycoliques",
        "Sérum tenseur à effet lifting immédiat",
        "Massage sculptant du visage et cou",
        "Masque tissu raffermissant professionnel"
      ],
      "Soin gold 18K anti-taches": [
        "Nettoyage dépigmentant spécialisé",
        "Peeling dépigmentant aux acides kojique",
        "Sérum or 18K et vitamine C",
        "Massage illuminateur aux poudres dorées",
        "Masque or anti-taches et éclaircissant"
      ],

      // Massages
      "Massage relaxant (45 Minutes)": [
        "Massage détente aux huiles essentielles",
        "Techniques de relaxation profonde",
        "Travail des tensions musculaires",
        "Harmonisation des énergies",
        "Moment de détente absolue"
      ],
      "Massage relaxant (60 Minutes)": [
        "Massage complet corps et visage",
        "Techniques de relaxation avancées",
        "Drainage lymphatique léger",
        "Étirements doux et mobilisations",
        "Relaxation profonde et méditative"
      ],
      "Massage tonique (45 Minutes)": [
        "Massage dynamisant et stimulant",
        "Techniques de réveil musculaire",
        "Amélioration de la circulation",
        "Tonification des tissus",
        "Boost d'énergie et vitalité"
      ],
      "Massage tonique (60 Minutes)": [
        "Massage complet tonifiant",
        "Techniques de massage sportif",
        "Stimulation de la circulation sanguine",
        "Raffermissement des muscles",
        "Redynamisation complète du corps"
      ],
      "Réflexologie": [
        "Massage des zones réflexes des pieds",
        "Stimulation des organes par les points",
        "Rééquilibrage énergétique global",
        "Détente profonde et bien-être",
        "Harmonisation du système nerveux"
      ],
      "Massage aux pochons": [
        "Massage aux pochons d'herbes chaudes",
        "Bienfaits des plantes aromatiques",
        "Détente musculaire profonde",
        "Amélioration de la circulation",
        "Expérience sensorielle unique"
      ],
      "Massage aux pierres chaudes": [
        "Massage aux pierres de basalte chaudes",
        "Détente musculaire par la chaleur",
        "Amélioration de la circulation",
        "Élimination des tensions profondes",
        "Relaxation profonde et thérapeutique"
      ],

      // Soins corps
      "Gommage corps oriental au savon noir": [
        "Préparation de la peau par vapeur",
        "Application du savon noir traditionnel",
        "Gommage au gant de crin (kessa)",
        "Exfoliation complète du corps",
        "Hydratation à l'huile d'argan"
      ],
      "Enveloppement corps detox argile verte": [
        "Préparation et nettoyage de la peau",
        "Application d'argile verte purifiante",
        "Enveloppement chauffant détoxifiant",
        "Élimination des toxines",
        "Hydratation réparatrice finale"
      ],
      "Soin corps hydratant à l'huile d'argan": [
        "Gommage doux préparatoire",
        "Massage nourrissant à l'huile d'argan",
        "Hydratation profonde des tissus",
        "Amélioration de l'élasticité cutanée",
        "Peau douce et satinée"
      ],
      "Gommage corps exfoliant au sel de mer": [
        "Préparation de la peau sous douche",
        "Application du gommage au sel marin",
        "Exfoliation énergique et purifiante",
        "Stimulation de la circulation",
        "Hydratation apaisante finale"
      ],
      "Soin corps raffermissant anti-cellulite": [
        "Analyse morphologique personnalisée",
        "Massage palper-rouler ciblé",
        "Application d'actifs raffermissants",
        "Techniques de drainage lymphatique",
        "Amélioration de la texture cutanée"
      ],

      // Bien-être
      "Séance de hammam traditionnel": [
        "Préparation dans l'espace vapeur",
        "Montée en température progressive",
        "Détoxification par la transpiration",
        "Purification des voies respiratoires",
        "Relaxation profonde et méditative"
      ],
      "Bain de vapeur aux huiles essentielles": [
        "Sélection d'huiles essentielles personnalisée",
        "Inhalation thérapeutique des vapeurs",
        "Bienfaits aromathérapeutiques",
        "Purification et décongestion",
        "Détente mentale et physique"
      ],
      "Thérapie par les couleurs (chromothérapie)": [
        "Analyse des besoins énergétiques",
        "Exposition aux couleurs thérapeutiques",
        "Rééquilibrage des chakras",
        "Harmonisation des énergies",
        "Amélioration du bien-être global"
      ],
      "Séance de relaxation guidée": [
        "Techniques de respiration profonde",
        "Relaxation musculaire progressive",
        "Méditation guidée personnalisée",
        "Libération du stress et tensions",
        "Retour à l'équilibre intérieur"
      ],
      "Soin énergétique aux cristaux": [
        "Sélection des cristaux selon vos besoins",
        "Placement énergétique sur les chakras",
        "Harmonisation des énergies subtiles",
        "Purification de l'aura",
        "Rééquilibrage vibratoire complet"
      ]
    };

    return detailsMap[title] || [
      "Soin personnalisé selon vos besoins",
      "Techniques professionnelles adaptées",
      "Produits de haute qualité",
      "Moment de détente et bien-être",
      "Résultats visibles et durables"
    ];
  };

  const showDetails = (title) => {
    setModalContent({
      title,
      details: getServiceDetails(title)
    });
  };

  const closeModal = () => setModalContent(null);

  return (
    <div className="services-page">
      <div className="container">
        <div className="page-header">
          <h1>Services de beauté et de bien-être</h1>
          <p>Découvrez notre gamme complète de soins pour le visage, le corps et les massages relaxants.</p>
        </div>

        <div className="service-tables">
          {/* Soins Visage */}
          <div className="service-column">
            <h2 className="service-section-title">Soins visage spécifiques</h2>
            <ul className="service-list">
              {servicesLeft.map((service, index) => (
                <li key={index} className="service-item">
                  <span>{service.title}</span>
                  <div>
                    <span>{service.price}</span>
                    <button className="detail-btn" onClick={() => showDetails(service.title)}>
                      Voir détails
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Massages */}
          <div className="service-column">
            <h2 className="service-section-title">Rituel de massages</h2>
            <ul className="service-list">
              {servicesRight.map((service, index) => (
                <li key={index} className="service-item">
                  <span>{service.title}</span>
                  <div>
                    <span>{service.price}</span>
                    <button className="detail-btn" onClick={() => showDetails(service.title)}>
                      Voir détails
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Nouveaux services - Soins Corps */}
          <div className="service-column">
            <h2 className="service-section-title">Soins corps & gommages</h2>
            <ul className="service-list">
              {servicesBodyCare.map((service, index) => (
                <li key={index} className="service-item">
                  <span>{service.title}</span>
                  <div>
                    <span>{service.price}</span>
                    <button className="detail-btn" onClick={() => showDetails(service.title)}>
                      Voir détails
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Nouveaux services - Bien-être */}
          <div className="service-column">
            <h2 className="service-section-title">Bien-être & relaxation</h2>
            <ul className="service-list">
              {servicesWellness.map((service, index) => (
                <li key={index} className="service-item">
                  <span>{service.title}</span>
                  <div>
                    <span>{service.price}</span>
                    <button className="detail-btn" onClick={() => showDetails(service.title)}>
                      Voir détails
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalContent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <h2>{modalContent.title}</h2>
            <p className="subtitle">Détails du soin</p>
            <ul className="modal-list">
              {modalContent.details.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

     
    </div>
  );
};

export default Services;