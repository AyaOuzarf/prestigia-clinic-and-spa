const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Configuration CORS
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ],
  credentials: true,
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Fichier de sauvegarde
const filePath = path.join(__dirname, 'file.json');

const readContacts = () => {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Erreur lecture fichier:', error);
    return [];
  }
};

const writeContacts = (contacts) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Erreur écriture fichier:', error);
    return false;
  }
};

// Test API
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Serveur fonctionnel!', 
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// API pour envoyer contact
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message, services } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({
      error: 'Champs obligatoires manquants.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Email invalide' });
  }

  const contacts = readContacts();

  const newContact = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: message.trim(),
    services: services ? services.trim() : '',
    date: new Date().toISOString()
  };

  contacts.push(newContact);

  if (writeContacts(contacts)) {
    res.status(200).json({
      message: 'Message bien enregistré.',
      id: newContact.id,
      success: true
    });
  } else {
    res.status(500).json({ error: 'Erreur lors de l\'enregistrement' });
  }
});

// API pour récupérer les contacts
app.get('/api/contacts', (req, res) => {
  const contacts = readContacts();
  res.status(200).json({
    contacts,
    total: contacts.length
  });
});

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route inconnue' });
});

// Créer le fichier s'il n'existe pas
if (!fs.existsSync(filePath)) {
  writeContacts([]);
  console.log('📁 Fichier file.json créé');
}

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
