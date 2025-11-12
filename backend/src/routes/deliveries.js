import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// GET /api/deliveries - Récupérer toutes les livraisons (admin seulement)
router.get('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const { status, orderId } = req.query;

    let deliveries = [...data.deliveries];

    // Filtrer par statut
    if (status) {
      deliveries = deliveries.filter(d => d.status === status);
    }

    // Filtrer par commande
    if (orderId) {
      deliveries = deliveries.filter(d => d.orderId === orderId);
    }

    // Trier par date estimée
    deliveries.sort((a, b) => new Date(a.estimatedDelivery) - new Date(b.estimatedDelivery));

    res.json(deliveries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch deliveries', message: error.message });
  }
});

// GET /api/deliveries/:id - Récupérer une livraison par ID (admin seulement)
router.get('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const delivery = data.deliveries.find(d => d.id === req.params.id);

    if (!delivery) {
      return res.status(404).json({ error: 'Delivery not found' });
    }

    res.json(delivery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch delivery', message: error.message });
  }
});

// POST /api/deliveries - Créer une livraison (admin seulement)
router.post('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const {
      orderId,
      customerName,
      customerPhone,
      address,
      trackingNumber,
      courier,
      courierPhone,
      estimatedDelivery
    } = req.body;

    // Validation
    if (!orderId || !customerName || !customerPhone || !address || !trackingNumber || !courier || !estimatedDelivery) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Vérifier que la commande existe
    const order = data.orders.find(o => o.id === orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const newDelivery = {
      id: uuidv4(),
      orderId,
      customerName,
      customerPhone,
      address,
      trackingNumber,
      courier,
      courierPhone,
      estimatedDelivery,
      status: 'En attente'
    };

    data.deliveries.push(newDelivery);
    writeData(data);

    res.status(201).json(newDelivery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create delivery', message: error.message });
  }
});

// PUT /api/deliveries/:id/status - Mettre à jour le statut d'une livraison (admin seulement)
router.put('/:id/status', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const deliveryIndex = data.deliveries.findIndex(d => d.id === req.params.id);

    if (deliveryIndex === -1) {
      return res.status(404).json({ error: 'Delivery not found' });
    }

    const { status, actualDelivery } = req.body;
    const validStatuses = ['En attente', 'En cours', 'Livré', 'Problème'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be one of: ' + validStatuses.join(', ') });
    }

    data.deliveries[deliveryIndex].status = status;
    if (actualDelivery && status === 'Livré') {
      data.deliveries[deliveryIndex].actualDelivery = actualDelivery;
    }

    writeData(data);

    res.json(data.deliveries[deliveryIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update delivery status', message: error.message });
  }
});

export default router;

