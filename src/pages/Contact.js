import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/Contact.css';

const Contact = () => {
  const location = useLocation();
  const state = location.state || {};
  const serviceFromState = state.service || '';

  // Configuration de l'API
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    services: serviceFromState
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [serverStatus, setServerStatus] = useState('unknown');

  // Test de connexion au serveur au chargement
  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/test`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (response.ok) {
          setServerStatus('connected');
          console.log('✅ Connexion au serveur réussie');
        } else {
          setServerStatus('error');
          console.log('❌ Serveur répond mais avec erreur');
        }
      } catch (error) {
        setServerStatus('disconnected');
        console.log('❌ Impossible de se connecter au serveur:', error);
      }
    };

    testConnection();
  }, [API_BASE_URL]);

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
    
    if (submitStatus.message) {
      setSubmitStatus({ type: '', message: '' });
    }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    console.log('🚀 Tentative d\'envoi du formulaire');
    console.log('Données à envoyer:', formData);
    console.log('URL API:', `${API_BASE_URL}/api/contact`);

    try {
      // Validation côté client
      const requiredFields = ['name', 'email', 'phone', 'message'];
      const emptyFields = requiredFields.filter(field => !formData[field].trim());
      
      if (emptyFields.length > 0) {
        setSubmitStatus({
          type: 'error',
          message: `Champs manquants: ${emptyFields.join(', ')}`
        });
        setIsSubmitting(false);
        return;
      }

      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setSubmitStatus({
          type: 'error',
          message: 'Veuillez entrer une adresse email valide.'
        });
        setIsSubmitting(false);
        return;
      }

      // Tentative d'envoi
      console.log('📤 Envoi de la requête...');
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 secondes de timeout

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      console.log('📥 Réponse reçue:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Succès:', result);
        
        setSubmitStatus({
          type: 'success',
          message: 'Votre message a été enregistré avec succès. Nous vous contacterons bientôt!'
        });
        resetForm();
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.log('❌ Erreur serveur:', errorData);
        
        setSubmitStatus({
          type: 'error',
          message: errorData.error || `Erreur serveur (${response.status})`
        });
      }

    } catch (error) {
      console.error('❌ Erreur de connexion:', error);
      
      let errorMessage = 'Une erreur de connexion s\'est produite.';
      
      if (error.name === 'AbortError') {
        errorMessage = 'Timeout: le serveur met trop de temps à répondre.';
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le serveur est démarré.';
      } else if (error.message.includes('NetworkError')) {
        errorMessage = 'Erreur réseau. Vérifiez votre connexion internet.';
      }
      
      setSubmitStatus({
        type: 'error',
        message: errorMessage
      });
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
            
            {/* Indicateur de statut du serveur */}
            {serverStatus === 'disconnected' && (
              <div className="status-message error">
                ⚠️ Impossible de se connecter au serveur. Vérifiez que le serveur est démarré sur le port 5000.
              </div>
            )}
            
            {/* Message de statut */}
            {submitStatus.message && (
              <div className={`status-message ${submitStatus.type}`}>
                {submitStatus.message}
              </div>
            )}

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

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting || serverStatus === 'disconnected'}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer'}
              </button>
            </form>

            {/* Informations de debug (à supprimer en production) */}
            <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
              <p>Debug: Serveur {serverStatus === 'connected' ? '✅' : '❌'} | API: {API_BASE_URL}</p>
            </div>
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