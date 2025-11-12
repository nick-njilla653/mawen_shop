import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/orders - Récupérer toutes les commandes (admin seulement)
router.get('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const { status, limit } = req.query;

    let orders = [...data.orders];

    // Filtrer par statut
    if (status) {
      orders = orders.filter(o => o.status === status);
    }

    // Limiter le nombre de résultats
    if (limit) {
      orders = orders.slice(0, Number(limit));
    }

    // Trier par date (plus récent en premier)
    orders.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders', message: error.message });
  }
});

// GET /api/orders/:id - Récupérer une commande par ID (admin seulement)
router.get('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const order = data.orders.find(o => o.id === req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order', message: error.message });
  }
});

// POST /api/orders - Créer une commande (public)
router.post('/', (req, res) => {
  try {
    const data = readData();
    const { customerName, customerEmail, customerPhone, items, total, paymentMethod, address } = req.body;

    // Validation
    if (!customerName || !customerEmail || !customerPhone || !items || !total || !paymentMethod || !address) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required and must not be empty' });
    }

    // Vérifier le stock
    for (const item of items) {
      const product = data.products.find(p => p.id === item.productId);
      if (!product) {
        return res.status(400).json({ error: `Product ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for product ${product.name}` });
      }
    }

    // Créer la commande
    const orderId = `ORD-${Date.now()}`;
    const newOrder = {
      id: orderId,
      customerName,
      customerEmail,
      customerPhone,
      items,
      total: Number(total),
      status: 'En attente',
      paymentMethod,
      date: new Date().toISOString().split('T')[0],
      address
    };

    // Mettre à jour le stock
    items.forEach(item => {
      const product = data.products.find(p => p.id === item.productId);
      if (product) {
        product.stock -= item.quantity;
        product.inStock = product.stock > 0;
      }
    });

    // Ajouter ou mettre à jour le client
    let client = data.clients.find(c => c.email === customerEmail);
    if (client) {
      client.totalOrders += 1;
      client.totalSpent += Number(total);
      client.lastOrder = newOrder.date;
      client.status = 'Actif';
    } else {
      client = {
        id: data.clients.length > 0 ? Math.max(...data.clients.map(c => c.id)) + 1 : 1,
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        totalOrders: 1,
        totalSpent: Number(total),
        lastOrder: newOrder.date,
        status: 'Actif',
        registrationDate: newOrder.date
      };
      data.clients.push(client);
    }

    // Ajouter la commande
    data.orders.push(newOrder);
    data.statistics.totalOrders += 1;
    data.statistics.totalSales += Number(total);
    data.statistics.totalCustomers = data.clients.length;

    writeData(data);

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order', message: error.message });
  }
});

// PUT /api/orders/:id/status - Mettre à jour le statut d'une commande (admin seulement)
router.put('/:id/status', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const orderIndex = data.orders.findIndex(o => o.id === req.params.id);

    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const { status } = req.body;
    const validStatuses = ['En attente', 'En cours', 'Livré', 'Annulé'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be one of: ' + validStatuses.join(', ') });
    }

    data.orders[orderIndex].status = status;
    writeData(data);

    res.json(data.orders[orderIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status', message: error.message });
  }
});

export default router;

