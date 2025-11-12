import express from 'express';
import { readData, writeData } from '../utils/dataManager.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// GET /api/products - Récupérer tous les produits (public)
router.get('/', (req, res) => {
  try {
    const data = readData();
    const { category, featured, search } = req.query;

    let products = [...data.products];

    // Filtrer par catégorie
    if (category) {
      products = products.filter(p => p.category === category);
    }

    // Filtrer les produits vedettes
    if (featured === 'true') {
      products = products.filter(p => p.featured);
    }

    // Recherche
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      );
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products', message: error.message });
  }
});

// GET /api/products/:id - Récupérer un produit par ID (public)
router.get('/:id', (req, res) => {
  try {
    const data = readData();
    const product = data.products.find(p => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product', message: error.message });
  }
});

// POST /api/products - Créer un produit (admin seulement)
router.post('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const { name, description, price, originalPrice, category, images, sizes, stock, rating, featured } = req.body;

    // Validation
    if (!name || !description || !price || !category || !images || !sizes || stock === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newProduct = {
      id: uuidv4(),
      name,
      description,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      category,
      images: Array.isArray(images) ? images : [images],
      sizes: Array.isArray(sizes) ? sizes : [sizes],
      stock: Number(stock),
      rating: rating ? Number(rating) : undefined,
      featured: featured === true || featured === 'true',
      inStock: Number(stock) > 0
    };

    data.products.push(newProduct);
    data.statistics.totalProducts = data.products.length;
    writeData(data);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product', message: error.message });
  }
});

// PUT /api/products/:id - Mettre à jour un produit (admin seulement)
router.put('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const productIndex = data.products.findIndex(p => p.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const updatedProduct = {
      ...data.products[productIndex],
      ...req.body,
      id: req.params.id, // Ne pas permettre de changer l'ID
      inStock: (req.body.stock !== undefined ? Number(req.body.stock) : data.products[productIndex].stock) > 0
    };

    data.products[productIndex] = updatedProduct;
    writeData(data);

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product', message: error.message });
  }
});

// DELETE /api/products/:id - Supprimer un produit (admin seulement)
router.delete('/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const data = readData();
    const productIndex = data.products.findIndex(p => p.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }

    data.products.splice(productIndex, 1);
    data.statistics.totalProducts = data.products.length;
    writeData(data);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product', message: error.message });
  }
});

export default router;

