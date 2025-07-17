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

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const sendEmail = async (emailData) => {
    try {
      // Utilisation de FormSubmit - service gratuit pour envoyer des emails
      const response = await fetch('https://formsubmit.co/ayaouzarf1@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: emailData.name,
          email: emailData.email,
          phone: emailData.phone,
          message: emailData.message,
          services: emailData.services || 'Aucun service spécifié',
          subject: `Nouveau message de contact - ${emailData.name}`,
          _captcha: 'false', // Désactiver le captcha
          _template: 'table' // Template en tableau
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Validation côté client
    const requiredFields = ['name', 'email', 'phone', 'message'];
    const emptyFields = requiredFields.filter(field => !formData[field].trim());
    
    if (emptyFields.length > 0) {
      alert(`Champs manquants: ${emptyFields.join(', ')}`);
      setIsSubmitting(false);
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Veuillez entrer une adresse email valide.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Tentative d'envoi par email
      const emailSent = await sendEmail(formData);
      
      if (emailSent) {
        console.log('Votre message a été envoyé avec succès ! Nous vous contacterons bientôt.');
        resetForm();
      } else {
        // Fallback: ouvrir le client email par défaut
        const subject = encodeURIComponent(`Nouveau message de contact - ${formData.name}`);
        const body = encodeURIComponent(
          `Nom: ${formData.name}\n` +
          `Email: ${formData.email}\n` +
          `Téléphone: ${formData.phone}\n` +
          `Service: ${formData.services || 'Non spécifié'}\n\n` +
          `Message:\n${formData.message}`
        );
        
        window.location.href = `mailto:ayaouzarf1@gmail.com?subject=${subject}&body=${body}`;
        alert('Votre client email va s\'ouvrir pour envoyer le message.');
        resetForm();
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      
      // Fallback: ouvrir le client email par défaut
      const subject = encodeURIComponent(`Nouveau message de contact - ${formData.name}`);
      const body = encodeURIComponent(
        `Nom: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Téléphone: ${formData.phone}\n` +
        `Service: ${formData.services || 'Non spécifié'}\n\n` +
        `Message:\n${formData.message}`
      );
      
      window.location.href = `mailto:ayaouzarf1@gmail.com?subject=${subject}&body=${body}`;
      alert('Votre client email va s\'ouvrir pour envoyer le message.');
      resetForm();
    } finally {
      setIsSubmitting(false);
    }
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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
                ></textarea>
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="services"
                  placeholder="Service choisi (facultatif)"
                  value={formData.services}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer'}
              </button>
            </form>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;