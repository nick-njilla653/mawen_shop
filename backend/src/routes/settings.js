import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/settings - Récupérer les paramètres (public pour les infos de base, admin pour tout)
router.get('/', (req, res) => {
  try {
    const data = readData();
    const settings = { ...data.settings };

    // Si l'utilisateur n'est pas admin, masquer certaines informations sensibles
    // Pour l'instant, on retourne tout (peut être amélioré)
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings', message: error.message });
  }
});

// GET /api/settings/statistics - Récupérer les statistiques (admin seulement)
router.get('/statistics', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    
    // Calculer des statistiques supplémentaires
    const lowStockProducts = data.products.filter(p => p.stock <= 5).length;
    const pendingOrders = data.orders.filter(o => o.status === 'En attente').length;

    const statistics = {
      ...data.statistics,
      lowStockProducts,
      pendingOrders
    };

    res.json(statistics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics', message: error.message });
  }
});

// PUT /api/settings - Mettre à jour les paramètres (admin seulement)
router.put('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    
    // Mettre à jour les paramètres
    data.settings = {
      ...data.settings,
      ...req.body
    };

    writeData(data);

    res.json(data.settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings', message: error.message });
  }
});

export default router;

