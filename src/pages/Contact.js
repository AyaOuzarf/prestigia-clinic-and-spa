import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/Contact.css';

const Contact = () => {
  const location = useLocation();
  const state = location.state || {};
  const serviceFromState = state.service || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    services: serviceFromState
  });

  useEffect(() => {
    if (serviceFromState) {
      setFormData((prev) => ({
        ...prev,
        services: serviceFromState
      }));
    }
  }, [serviceFromState]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      services: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation côté client
    const requiredFields = ['name', 'email', 'phone', 'message'];
    const emptyFields = requiredFields.filter(field => !formData[field].trim());
    
    if (emptyFields.length > 0) {
      alert(`Champs manquants: ${emptyFields.join(', ')}`);
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Veuillez entrer une adresse email valide.');
      return;
    }

    // Simulation d'envoi réussi
    alert('Votre message a été enregistré avec succès. Nous vous contacterons bientôt!');
    resetForm();
  };

  return (
    <div className="contact-page">
      <div className="contact-background">
        <div className="contact-shape-golden"></div>
        <div className="contact-shape-elegant"></div>
      </div>

      <div className="contact-container">
        <div className="contact-page-header">
          <h1 className="contact-page-title">Contactez-nous</h1>
          <p className="contact-page-subtitle">
            Prenez rendez-vous ou envoyez-nous un message. Notre équipe à Nador est à votre disposition pour vous offrir les meilleurs soins esthétiques.
          </p>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form">
            <h2>Prendre rendez-vous ou envoyer un message</h2>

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
                <textarea
                  name="message"
                  placeholder="Votre message, questions ou préférences pour le rendez-vous"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="services"
                  placeholder="Service choisi (facultatif)"
                  value={formData.services}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="submit-btn">
                Envoyer
              </button>
            </form>
          </div>
        </div>

        <div className="contact-stats">
          <div className="contact-stat-item">
            <div className="contact-stat-number">500+</div>
            <div className="contact-stat-label">Clients satisfaits</div>
          </div>
          <div className="contact-stat-item">
            <div className="contact-stat-number">3</div>
            <div className="contact-stat-label">Années d'expérience</div>
          </div>
          <div className="contact-stat-item">
            <div className="contact-stat-number">24h</div>
            <div className="contact-stat-label">Réponse rapide</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;