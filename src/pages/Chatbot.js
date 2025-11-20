import React, { useState, useEffect, useRef } from 'react';
import '../styles/Chatbot.css';

const PrestigiaChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Bienvenue chez Prestigia Clinic & Spa! 🌿✨ Comment puis-je vous aider aujourd'hui?",
      options: ['Nos Services', 'Nos Offres', 'Horaires', 'Contact', 'Réservation']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Icônes SVG
  const MessageIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  );

  const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );

  const SendIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  );

  const SparkleIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"/>
    </svg>
  );

  // CATÉGORIES DE SERVICES - DONNÉES SYNCHRONISÉES AVEC Services.js
  const serviceCategories = {
    'Soins Visage': {
      icon: '✨',
      services: [
        { name: 'Soin basique Gold', price: '400 DH', description: 'Soin visage classique avec produits premium' },
        { name: 'Soin Hydra vitalité', price: '400 DH', description: 'Hydratation profonde et revitalisation' },
        { name: 'Modelage visage', price: '150 DH', description: 'Massage relaxant du visage' },
        { name: 'Hydrafacial Signature', price: '650 DH', description: 'Traitement innovant 3 en 1' },
        { name: 'Hydrafacial Préstigia', price: '800 DH', description: 'Version premium avec sérum exclusif' },
        { name: 'Hydrafacial Diamond "Anti âge et collagène"', price: '1000 DH', description: 'Traitement anti-âge de luxe' }
      ]
    },
    'Germaine de Capuccini': {
      icon: '✨',
      services: [
        { name: 'Royal Jelly', price: 'Prix sur devis', description: 'Soin nourrissant et revitalisant profond' },
        { name: 'Hyaluronique', price: 'Prix sur devis', description: 'Hydratation profonde avec acide hyaluronique' },
        { name: 'Excel Therapy O2', price: 'Prix sur devis', description: 'Traitement oxygénant global anti-âge' },
        { name: 'Purexpert', price: 'Prix sur devis', description: 'Traitement antibactérien pour peaux acnéiques' },
        { name: 'Radiance C+ Vitamine C', price: 'Prix sur devis', description: 'Traitement anti-âge réparant l\'éclat' },
        { name: 'Timexpert Lift In', price: '1000 DH', description: 'Concept lifting : Relever, Remplir et Tendre' },
        { name: 'Timexpert Rides Neo Age', price: '1000 DH', description: 'Réduction des rides et amélioration de la densité' },
        { name: 'Timexpert SNRS', price: 'Prix sur devis', description: 'Traitement anti-âge global innovant' }
      ]
    },
    'Soins Cheveux': {
      icon: '✨',
      services: [
        { name: 'K18', price: '450 – 750 DH', description: 'Réparateur profond, soin premium très demandé' },
        { name: 'Olaplex (3 étapes)', price: '400 – 650 DH', description: 'Réputé pour renforcer et protéger les cheveux' },
        { name: 'Nashi Argan', price: '350 – 550 DH', description: 'Soin nourrissant et fortifiant' },
        { name: 'Aminoplex', price: '300 – 600 DH', description: 'Soin à base d\'acides aminés pour cheveux fragiles' },
        { name: 'Filler Therapy Nashi', price: '400 – 600 DH', description: 'Soin combleur pour cheveux secs et cassants' },
        { name: 'Soin Wella Ultimate Repair', price: '650 – 800 DH', description: 'Soin réparateur intense' },
        { name: 'Soin Cheveux à l\'Or 18K', price: '400 – 650 DH', description: 'Soin luxueux avec or 18 carats' }
      ]
    },
    'Head Spa': {
      icon: '✨',
      services: [
        { name: 'Forfait Complet Head Spa', price: '1000 DH', description: 'Soin cheveux + Massage corporel + Brushing' },
        { name: 'Head Spa 30 minutes', price: 'Sur devis', description: 'Version express (détente cuir chevelu + massage épaules/nuque)' },
        { name: 'Head Spa 45 minutes', price: 'Sur devis', description: 'Version standard (nettoyage, gommage, massage profond, sérum)' },
        { name: 'Head Spa 60 minutes', price: 'Sur devis', description: 'Version complète (longueurs, serviette chaude, aromathérapie)' }
      ]
    },
    'Massages': {
      icon: '✨',
      services: [
        { name: 'Massage relaxant 45min', price: '300 DH', description: 'Détente profonde et décontraction musculaire' },
        { name: 'Massage relaxant 60min', price: '350 DH', description: 'Relaxation complète corps et esprit' },
        { name: 'Massage Medical therapy', price: '500 DH', description: 'Massage thérapeutique spécialisé' },
        { name: 'Massage tonique 60min', price: '450 DH', description: 'Massage stimulant et revitalisant' },
        { name: 'Massage Suédois', price: '450 DH', description: 'Technique traditionnelle nordique' },
        { name: 'Massage Sportif', price: '500 DH', description: 'Récupération et préparation sportive' },
        { name: 'Massage Thaïlandais', price: '500 DH', description: 'Massage traditionnel oriental' },
        { name: 'Massage aux pierres chaudes', price: '600 DH', description: 'Détente profonde par la chaleur' },
        { name: 'Massage aux pochons', price: '400 DH', description: 'Massage aux herbes aromatiques' }
      ]
    },
    'Soins Minceur': {
      icon: '✨',
      services: [
        { name: 'Lipocavitation', price: '300 – 400 DH', description: 'Ultrasons ciblés pour détruire les graisses' },
        { name: 'Maderothérapie', price: '300 – 600 DH', description: 'Massage avec instruments en bois pour remodeler' },
        { name: 'Pressothérapie', price: '300 – 400 DH', description: 'Drainage par bottes gonflables, anti-cellulite' },
        { name: 'Forfait 5 séances (chaque technique)', price: '-10%', description: 'Réduction sur forfait de 5 séances' },
        { name: 'Pack Complet Minceur (1 séance)', price: '750 DH', description: 'Combinaison des 3 techniques' },
        { name: 'Pack Complet Minceur (2 séances)', price: '800 DH', description: '2 séances combinées' },
        { name: 'Pack Complet Minceur (3 séances)', price: '850 DH', description: '3 séances combinées' },
        { name: 'Pack Complet Minceur (4 séances)', price: '850 DH', description: '4 séances combinées' },
        { name: 'Pack Complet Minceur (5 séances)', price: '900 DH', description: 'Cure complète minceur' },
        { name: 'Pack Complet Minceur (Séance finale)', price: '1300 DH', description: 'Séance de clôture intensive' }
      ]
    },
    'Beauté des Mains': {
      icon: '✨',
      services: [
        { name: 'Manucure Spa Classique', price: '150 DH', description: 'Sans pose vernis, soin complet' },
        { name: 'Manucure sèche', price: '60 DH', description: 'Soin rapide et efficace' },
        { name: 'Manucure de niche', price: '250 DH', description: 'Soin premium personnalisé' },
        { name: 'Manucure de niche +', price: '170 DH', description: 'Version améliorée de la manucure de niche' },
        { name: 'Manucure Préstigia', price: '350 DH', description: 'Soin luxueux exclusif' },
        { name: 'Pose vernis semi-permanent', price: '200 DH', description: 'Tenue longue durée' },
        { name: 'Pose vernis semi-permanent french', price: '250 DH', description: 'French manucure semi-permanente' },
        { name: 'Gel', price: '450 DH', description: 'Renforcement en gel' },
        { name: 'Gel semi-permanent', price: '500 DH', description: 'Gel avec couleur longue durée' },
        { name: 'BIAB', price: '350 DH', description: 'Builder In A Bottle' },
        { name: 'BIAB avec capsule', price: '400 DH', description: 'Extension avec BIAB' },
        { name: 'BIAB french avec capsule', price: '550 DH', description: 'French avec extension BIAB' },
        { name: 'Remplissage', price: '350 DH', description: 'Remplissage pour gel ou BIAB' },
        { name: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Pose d\'ongles avec vernis longue tenue' },
        { name: 'Faux ongles + semi-permanent french', price: '350 DH', description: 'Version french avec vernis longue tenue' },
        { name: 'Dépose vernis semi-permanent', price: '50 DH', description: 'Retrait du vernis semi-permanent' },
        { name: 'Dépose acrylique - gel', price: '100 DH', description: 'Retrait complet gel/acrylique' },
        { name: 'Design', price: '10 – 20 DH', description: 'Décorations artistiques des ongles' },
        { name: 'Effet chrome', price: '120 DH', description: 'Effet métallique brillant' },
        { name: 'Cat-eye', price: '120 DH', description: 'Effet magnétique oeil-de-chat' },
        { name: 'Pose Vernis Halal Long Stay (Mains)', price: '100 DH', description: 'Vernis halal longue tenue' }
      ]
    },
    'Beauté des Pieds': {
      icon: '✨',
      services: [
        { name: 'Pédicure Spa Classique', price: '200 DH', description: 'Sans pose vernis, soin complet' },
        { name: 'Pédicure de niche', price: '450 DH', description: 'Soin premium personnalisé' },
        { name: 'Pédicure de niche +', price: '500 DH', description: 'Version améliorée de la pédicure de niche' },
        { name: 'Pédicure médicale', price: '500 DH', description: 'Soin thérapeutique spécialisé' },
        { name: 'Pédicure Préstigia', price: '450 DH', description: 'Soin luxueux exclusif' },
        { name: 'Pose vernis semi-permanent', price: '200 DH', description: 'Tenue longue durée pieds' },
        { name: 'Pose vernis classique Pieds', price: '60 DH', description: 'Vernis traditionnel' },
        { name: 'Gel pieds', price: '450 DH', description: 'Renforcement en gel pour pieds' },
        { name: 'Gel semi-permanent', price: '500 DH', description: 'Gel avec couleur longue durée pour pieds' },
        { name: 'BIAB avec capsule pieds', price: '450 DH', description: 'Extension BIAB pour pieds' },
        { name: 'BIAB french avec capsule pieds', price: '500 DH', description: 'French avec extension BIAB' },
        { name: 'Remplissage', price: '300 DH', description: 'Remplissage pour gel ou BIAB pieds' },
        { name: 'Faux ongles + semi-permanent', price: '300 DH', description: 'Faux ongles avec vernis longue tenue' },
        { name: 'Dépose des faux ongles - gel', price: '100 DH', description: 'Retrait des faux ongles en gel' },
        { name: 'Dépose semi-permanent', price: '50 DH', description: 'Retrait du semi-permanent pieds' },
        { name: 'Bain paraffine pieds', price: '50 DH', description: 'Soin hydratant intensif' },
        { name: 'Pose Vernis Halal Long Stay (Pieds)', price: '150 DH', description: 'Vernis halal longue tenue' }
      ]
    },
    'Maquillage': {
      icon: '✨',
      services: [
        { name: 'Maquillage de jour', price: '400 DH', description: 'Maquillage naturel et élégant' },
        { name: 'Maquillage soirée', price: '500 DH', description: 'Look glamour pour événements' },
        { name: 'Rehaussement de cils avec coloration', price: '500 DH', description: 'Effet mascara permanent' },
        { name: 'Browlift avec coloration', price: '500 DH', description: 'Restructuration des sourcils' },
        { name: 'Coloration sourcils', price: '100 DH', description: 'Teinture professionnelle' }
      ]
    }
  };

  // OFFRES SPÉCIALES - SYNCHRONISÉES
  const specialOffers = [
    { 
      title: 'Forfait Minceur', 
      desc: '5 séances au choix avec -10% de réduction', 
      price: 'Économisez jusqu\'à 300 DH',
      details: 'Choisissez parmi: Lipocavitation, Maderothérapie ou Pressothérapie. Valable 2 mois.'
    },
    { 
      title: 'Head Spa Complet', 
      desc: 'Soin cheveux + Massage corporel + Brushing', 
      price: '1000 DH',
      details: 'Expérience complète: Head Spa 60min + Massage relaxant + Brushing professionnel'
    },
    { 
      title: 'Beauté Complète', 
      desc: 'Manucure + Pédicure + Soin visage', 
      price: 'Sur devis',
      details: 'Journée complète de beauté: Manucure Préstigia + Pédicure Préstigia + Soin visage au choix'
    }
  ];

  // Réponses générales
  const generalResponses = {
    horaires: {
      response: "🕒 Nos horaires d'ouverture:\n\n📅 Lundi - Samedi: 9h00 - 19h00\n❌ Dimanche: Fermé\n\n📞 Sur rendez-vous uniquement",
      options: ['Nos Services', 'Réserver', 'Contact']
    },
    contact: {
      response: "📞 Contactez-nous:\n\n☎️ Téléphone: 05 32 31 65 79\n📱 WhatsApp: +212 532 316 579\n📍 Adresse: Nador, Maroc\n\n💬 Suivez-nous sur Instagram et Facebook!",
      options: ['Horaires', 'Nos Services', 'Réservation']
    },
    reservation: {
      response: "📅 Pour réserver:\n\n1️⃣ Appelez: 05 32 31 65 79\n2️⃣ WhatsApp: +212 532 316 579\n3️⃣ Formulaire sur notre site\n\n⏰ Réservation obligatoire - Confirmation rapide!",
      options: ['Nos Services', 'Horaires', 'Contact']
    }
  };

  const findBestMatch = (userInput) => {
    const input = userInput.toLowerCase().trim();
    
    // Vérifier si demande détails d'une catégorie spécifique (AVANT les autres vérifications)
    for (const category of Object.keys(serviceCategories)) {
      if (input === category.toLowerCase() || input.includes(category.toLowerCase())) {
        return { type: 'category_details', category };
      }
    }
    
    // Vérifier détails d'une offre
    for (const offer of specialOffers) {
      if (input.includes(offer.title.toLowerCase())) {
        return { type: 'offer_details', offer };
      }
    }
    
    // Vérifier les catégories de services
    if (input.includes('service') || input.includes('soin')) {
      return { type: 'services_list' };
    }
    
    // Vérifier les offres
    if (input.includes('offre') || input.includes('forfait') || input.includes('promotion')) {
      return { type: 'offers_list' };
    }
    
    // Mots-clés généraux
    const generalKeywords = {
      horaires: ['horaire', 'heure', 'ouvert', 'ouvre', 'ferme', 'fermé', 'quand'],
      contact: ['contact', 'téléphone', 'phone', 'appel', 'numéro', 'adresse', 'où', 'whatsapp'],
      reservation: ['réserver', 'rendez-vous', 'rdv', 'booking', 'réservation', 'prendre']
    };
    
    for (const [key, words] of Object.entries(generalKeywords)) {
      if (words.some(word => input.includes(word))) {
        return { type: 'general', key };
      }
    }
    
    return { type: 'default' };
  };

  const handleSendMessage = (text = inputValue) => {
    if (!text.trim()) return;

    const userMessage = { type: 'user', text: text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const matchResult = findBestMatch(text);
      let botResponse;

      if (matchResult.type === 'services_list') {
        const categoriesList = Object.keys(serviceCategories)
          .map(cat => `${serviceCategories[cat].icon} ${cat}`)
          .join('\n');
        
        botResponse = {
          type: 'bot',
          text: `💎 NOS CATÉGORIES DE SERVICES:\n\n${categoriesList}\n\nChoisissez une catégorie pour voir les détails et tarifs:`,
          options: Object.keys(serviceCategories)
        };
      } else if (matchResult.type === 'category_details') {
        const category = matchResult.category;
        const categoryData = serviceCategories[category];
        const servicesList = categoryData.services
          .map(s => `💎 ${s.name}: ${s.price}\n   ${s.description}`)
          .join('\n\n');
        
        botResponse = {
          type: 'bot',
          text: `${categoryData.icon} ${category.toUpperCase()}\n\n${servicesList}\n\nVoulez-vous réserver?`,
          options: ['Réserver', 'Autres services', 'Nos Offres']
        };
      } else if (matchResult.type === 'offers_list') {
        const offersList = specialOffers
          .map(o => `🎁 ${o.title}\n   ${o.desc}`)
          .join('\n\n');
        
        botResponse = {
          type: 'bot',
          text: `🎁 NOS OFFRES SPÉCIALES:\n\n${offersList}\n\nCliquez sur une offre pour voir les détails:`,
          options: specialOffers.map(o => o.title)
        };
      } else if (matchResult.type === 'offer_details') {
        const offer = matchResult.offer;
        botResponse = {
          type: 'bot',
          text: `🎁 ${offer.title.toUpperCase()}\n\n📝 ${offer.desc}\n\n💰 ${offer.price}\n\nℹ️ Détails:\n${offer.details}\n\nIntéressé(e)?`,
          options: ['Réserver', 'Autres offres', 'Nos Services']
        };
      } else if (matchResult.type === 'general') {
        const info = generalResponses[matchResult.key];
        botResponse = {
          type: 'bot',
          text: info.response,
          options: info.options
        };
      } else {
        botResponse = {
          type: 'bot',
          text: "Je suis là pour vous aider! 😊\n\nQue souhaitez-vous savoir?",
          options: ['Nos Services', 'Nos Offres', 'Horaires', 'Contact', 'Réservation']
        };
      }

      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  const handleOptionClick = (option) => {
    handleSendMessage(option);
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} className="chatbot-floating-btn">
          <MessageIcon />
          <span>Besoin d'aide?</span>
          <div className="chatbot-sparkle">
            <SparkleIcon />
          </div>
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">✨</div>
              <div>
                <h3 className="chatbot-title">Prestigia Assistant</h3>
                <p className="chatbot-status">En ligne • Répond instantanément</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chatbot-close-btn">
              <CloseIcon />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className="chatbot-message-wrapper">
                <div className={`chatbot-message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}>
                  <p className="chatbot-message-text">{message.text}</p>
                </div>

                {message.options && message.type === 'bot' && (
                  <div className="chatbot-options">
                    {message.options.map((option, optIndex) => (
                      <button
                        key={optIndex}
                        onClick={() => handleOptionClick(option)}
                        className="chatbot-option-btn"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-container">
            <div className="chatbot-input-wrapper">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Posez votre question..."
                className="chatbot-input"
              />
              <button onClick={() => handleSendMessage()} className="chatbot-send-btn">
                <SendIcon />
              </button>
            </div>
            <p className="chatbot-footer-text">💬 Réponses instantanées 24/7</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrestigiaChatbot;