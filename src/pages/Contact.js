import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pouvez ajouter la logique pour envoyer le formulaire
    console.log('Formulaire soumis:', formData);
    alert('Votre message a été envoyé! Nous vous contacterons bientôt.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Contactez-nous</h1>
          <p>Prenez rendez-vous ou posez-nous vos questions</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Informations de contact</h2>
            <div className="info-item">
              <h3>📍 Adresse</h3>
              <p>123 Rue de la Beauté<br />Taza, Fès-Meknès, Maroc</p>
            </div>
            <div className="info-item">
              <h3>📞 Téléphone</h3>
              <p>+212 6XX XXX XXX</p>
            </div>
            <div className="info-item">
              <h3>📧 Email</h3>
              <p>contact@3rcentre.ma</p>
            </div>
            <div className="info-item">
              <h3>🕐 Horaires</h3>
              <p>Lundi - Vendredi: 9h - 18h<br />Samedi: 9h - 16h<br />Dimanche: Fermé</p>
            </div>
          </div>
          
          <div className="contact-form">
            <h2>Prendre un rendez-vous</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Votre téléphone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choisir un service</option>
                  <option value="facial">Soins du visage</option>
                  <option value="amincissement">Amincissement</option>
                  <option value="massage">Massage thérapeutique</option>
                  <option value="epilation">Épilation</option>
                  <option value="corporel">Soins corporels</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Votre message ou besoins spécifiques"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;