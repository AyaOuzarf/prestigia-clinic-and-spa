import React from 'react';
import '../styles/Procedure.css';
import '../styles/App.css';



const Procedures = () => {
  const popularProcedures = [
    { id: 1, name: "Lipocavitation" },
    { id: 2, name: "Pressothérapie" },
    { id: 3, name: "Maderothérapie" },
    { id: 4, name: "Hydrafacial" },
    { id: 5, name: "Soins Cheveux K18" },
    { id: 6, name: "Massage aux pierres chaudes" },
    { id: 7, name: "Manucure Préstigia" },
    { id: 8, name: "Head Spa Préstigia" }
  ];

  const procedures = [
    {
      id: 1,
      title: "Consultation initiale",
      description: "Évaluation complète de vos besoins et objectifs de beauté. Analyse personnalisée pour déterminer les soins les plus adaptés à votre type de peau et vos attentes.",
      duration: "30 min",
      price: "Gratuite"
    },
    {
      id: 2,
      title: "Diagnostic beauté approfondi",
      description: "Analyse complète de votre peau avec équipement spécialisé. Évaluation de l'état de vos cheveux, ongles et besoins corporels pour un plan de soin optimal.",
      duration: "45 min",
      price: "150 DH"
    },
    {
      id: 3,
      title: "Plan de soins personnalisé",
      description: "Élaboration d'un programme sur mesure combinant les techniques les plus adaptées : soins visage, corporels, manucure/pédicure et traitements capillaires.",
      duration: "30 min",
      price: "Inclus"
    },
    {
      id: 4,
      title: "Suivi et ajustements",
      description: "Accompagnement régulier avec évaluation des résultats et ajustements du traitement. Conseils personnalisés pour maintenir les bénéfices à long terme.",
      duration: "20 min",
      price: "100 DH"
    }
  ];

  return (
    <div className="procedures-page">
      <div className="container">
        <div className="popular-procedures-section">
          <div className="procedures-content">
            <div className="decorative-elements">
              <div className="leaf-decoration leaf-1"></div>
              <div className="leaf-decoration leaf-2"></div>
              <div className="leaf-decoration leaf-3"></div>
            </div>
            
            <h1 className="procedures-main-title">Les Soins les Plus Populaires</h1>
            <p className="procedures-description">
              Découvrez nos soins les plus populaires qui transforment votre beauté au quotidien. 
              Notre salon de beauté vous propose une gamme complète de traitements professionnels : 
              soins minceur innovants, traitements capillaires de luxe, soins visage haute technologie, 
              et prestations ongles de qualité premium. Chaque soin est personnalisé pour répondre 
              à vos besoins spécifiques et vous offrir une expérience de beauté exceptionnelle.
            </p>
            
            <div className="procedures-grid">
              {popularProcedures.map((procedure) => (
                <div key={procedure.id} className="procedure-item no-checkbox">
                  <span className="procedure-name">{procedure.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="procedures-timeline">
          {procedures.map((procedure, index) => (
            <div key={procedure.id} className="procedure-step">
              <div className="step-number">{index + 1}</div>
              <div className="step-content">
                <h3>{procedure.title}</h3>
                <p>{procedure.description}</p>
                <div className="step-details">
                  <span className="duration">⏱️ {procedure.duration}</span>
                  <span className="price">💰 {procedure.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <h2>Prêt à commencer votre transformation beauté ?</h2>
          <p>Contactez-nous pour programmer votre consultation gratuite et découvrir nos soins premium</p>
          <button className="cta-button">Prendre rendez-vous</button>
        </div>
      </div>
    </div>
  );
};

export default Procedures;