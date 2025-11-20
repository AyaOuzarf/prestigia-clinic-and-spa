// Import des hooks React et du routeur
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/Contact.css';

const Contact = () => {
  // Récupère l'état passé via le routeur (par exemple, le nom du service sélectionné)
  const location = useLocation();
  const state = location.state || {};
  const serviceFromState = state.service || '';

  // Définition de l'état du formulaire avec des valeurs initiales
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    services: serviceFromState
  });

  // État pour savoir si le formulaire est en cours de soumission
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Met à jour le champ "services" si une valeur est transmise via l'état du routeur
  useEffect(() => {
    if (serviceFromState) {
      setFormData((prev) => ({
        ...prev,
        services: serviceFromState
      }));
    }
  }, [serviceFromState]);

  // Fonction appelée à chaque changement dans les champs du formulaire
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Réinitialise tous les champs du formulaire
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      services: ''
    });
  };

  // Fonction pour envoyer les données par email via formsubmit.co
  const sendEmail = async (emailData) => {
    try {
      // Appel à l’API de FormSubmit (nécessite une configuration côté formsubmit.co)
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
          _captcha: 'false',
          _template: 'table'
        })
      });

      // Retourne true si la requête est un succès (code HTTP 200)
      return response.ok;
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      return false;
    }
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    setIsSubmitting(true); // Indique que le formulaire est en cours d'envoi

    // Vérifie que tous les champs requis sont remplis
    const requiredFields = ['name', 'email', 'phone', 'message'];
    const emptyFields = requiredFields.filter(field => !formData[field].trim());

    if (emptyFields.length > 0) {
      alert(`Champs manquants: ${emptyFields.join(', ')}`);
      setIsSubmitting(false);
      return;
    }

    // Vérifie le format de l'adresse email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Veuillez entrer une adresse email valide.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Envoie du formulaire
      const emailSent = await sendEmail(formData);

      if (emailSent) {
        console.log('Votre message a été envoyé avec succès ! Nous vous contacterons bientôt.');
        resetForm();
      } else {
        // Si échec : ouvre le client email de l'utilisateur avec les infos préremplies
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
      // Gestion d’erreur en cas d’échec d’envoi
      console.error('Erreur lors de l\'envoi:', error);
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
      // Réactive le formulaire à la fin du processus
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Arrière-plan décoratif */}
      <div className="contact-background">
        <div className="contact-shape-golden"></div>
        <div className="contact-shape-elegant"></div>
      </div>

      {/* Contenu principal */}
      <div className="contact-container">
        {/* Titre de la page */}
        <div className="contact-page-header">
          <h1 className="contact-page-title">Contactez-nous</h1>
          <p className="contact-page-subtitle">
            Prenez rendez-vous ou envoyez-nous un message. Notre équipe à Nador est à votre disposition pour vous offrir les meilleurs soins esthétiques.
          </p>
        </div>

        {/* Formulaire de contact */}
        <div className="contact-form-wrapper">
          <div className="contact-form">
            <h2>Prendre rendez-vous ou envoyer un message</h2>

            <form onSubmit={handleSubmit}>
              {/* Champ nom */}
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

              {/* Champ email */}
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

              {/* Champ téléphone */}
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

              {/* Champ message */}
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

              {/* Champ service (optionnel) */}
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

              {/* Bouton de soumission */}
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
