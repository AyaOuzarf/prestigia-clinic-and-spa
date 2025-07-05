import React from 'react';

const Procedures = () => {
  const procedures = [
    {
      id: 1,
      title: "Consultation initiale",
      description: "Évaluation complète de vos besoins et objectifs",
      duration: "30 min",
      price: "Gratuite"
    },
    {
      id: 2,
      title: "Analyse de la peau",
      description: "Diagnostic approfondi avec équipement spécialisé",
      duration: "45 min",
      price: "150 DH"
    },
    {
      id: 3,
      title: "Plan personnalisé",
      description: "Élaboration d'un programme sur mesure",
      duration: "30 min",
      price: "Inclus"
    },
    {
      id: 4,
      title: "Suivi régulier",
      description: "Accompagnement et ajustements du traitement",
      duration: "20 min",
      price: "100 DH"
    }
  ];

  return (
    <div className="procedures-page">
      <div className="container">
        <div className="page-header">
          <h1>Nos Procédures</h1>
          <p>Découvrez notre approche méthodique et personnalisée</p>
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
          <h2>Prêt à commencer votre transformation ?</h2>
          <p>Contactez-nous pour programmer votre consultation gratuite</p>
          <button className="cta-button">Prendre rendez-vous</button>
        </div>
      </div>
    </div>
  );
};

export default Procedures;
