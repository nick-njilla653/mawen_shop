import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// GET /api/promotions - Récupérer toutes les promotions
router.get('/', (req, res) => {
  try {
    const data = readData();
    const { active } = req.query;

    let promotions = [...data.promotions];

    // Filtrer les promotions actives
    if (active === 'true') {
      const now = new Date().toISOString().split('T')[0];
      promotions = promotions.filter(p =>
        p.isActive &&
        p.startDate <= now &&
        p.endDate >= now &&
        (p.usageLimit === undefined || p.currentUsage < p.usageLimit)
      );
    }

    res.json(promotions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promotions', message: error.message });
  }
});

// GET /api/promotions/:id - Récupérer une promotion par ID
router.get('/:id', (req, res) => {
  try {
    const data = readData();
    const promotion = data.promotions.find(p => p.id === req.params.id);

    if (!promotion) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    res.json(promotion);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch promotion', message: error.message });
  }
});

// POST /api/promotions - Créer une promotion (admin seulement)
router.post('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const {
      name,
      description,
      discountType,
      discountValue,
      startDate,
      endDate,
      isActive,
      products,
      categories,
      minOrderAmount,
      maxDiscount,
      usageLimit
    } = req.body;

    // Validation
    if (!name || !description || !discountType || !discountValue || !startDate || !endDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['percentage', 'fixed'].includes(discountType)) {
      return res.status(400).json({ error: 'discountType must be "percentage" or "fixed"' });
    }

    const newPromotion = {
      id: uuidv4(),
      name,
      description,
      discountType,
      discountValue: Number(discountValue),
      startDate,
      endDate,
      isActive: isActive === true || isActive === 'true',
      products: Array.isArray(products) ? products : [],
      categories: Array.isArray(categories) ? categories : [],
      minOrderAmount: minOrderAmount ? Number(minOrderAmount) : undefined,
      maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
      usageLimit: usageLimit ? Number(usageLimit) : undefined,
      currentUsage: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    data.promotions.push(newPromotion);
    writeData(data);

    res.status(201).json(newPromotion);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create promotion', message: error.message });
  }
});

// PUT /api/promotions/:id - Mettre à jour une promotion (admin seulement)
router.put('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const promotionIndex = data.promotions.findIndex(p => p.id === req.params.id);

    if (promotionIndex === -1) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    data.promotions[promotionIndex] = {
      ...data.promotions[promotionIndex],
      ...req.body,
      id: req.params.id, // Ne pas permettre de changer l'ID
      updatedAt: new Date().toISOString().split('T')[0]
    };

    writeData(data);

    res.json(data.promotions[promotionIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update promotion', message: error.message });
  }
});

// DELETE /api/promotions/:id - Supprimer une promotion (admin seulement)
router.delete('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const promotionIndex = data.promotions.findIndex(p => p.id === req.params.id);

    if (promotionIndex === -1) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    data.promotions.splice(promotionIndex, 1);
    writeData(data);

    res.json({ message: 'Promotion deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete promotion', message: error.message });
  }
});

export default router;

