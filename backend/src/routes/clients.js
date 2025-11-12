import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/clients - Récupérer tous les clients (admin seulement)
router.get('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const { status, limit } = req.query;

    let clients = [...data.clients];

    // Filtrer par statut
    if (status) {
      clients = clients.filter(c => c.status === status);
    }

    // Limiter le nombre de résultats
    if (limit) {
      clients = clients.slice(0, Number(limit));
    }

    // Trier par date d'inscription (plus récent en premier)
    clients.sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate));

    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch clients', message: error.message });
  }
});

// GET /api/clients/:id - Récupérer un client par ID (admin seulement)
router.get('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const client = data.clients.find(c => c.id === Number(req.params.id));

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch client', message: error.message });
  }
});

// PUT /api/clients/:id - Mettre à jour un client (admin seulement)
router.put('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const clientIndex = data.clients.findIndex(c => c.id === Number(req.params.id));

    if (clientIndex === -1) {
      return res.status(404).json({ error: 'Client not found' });
    }

    data.clients[clientIndex] = {
      ...data.clients[clientIndex],
      ...req.body,
      id: Number(req.params.id) // Ne pas permettre de changer l'ID
    };

    writeData(data);

    res.json(data.clients[clientIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update client', message: error.message });
  }
});

export default router;

