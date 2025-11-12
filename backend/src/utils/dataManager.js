import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

// Données initiales
const initialData = {
  products: [
    {
      id: '1',
      name: 'Robe d\'été légère',
      description: 'Robe élégante et confortable pour l\'été',
      price: 15000,
      originalPrice: 20000,
      category: 'robes',
      images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400'],
      sizes: ['S', 'M', 'L', 'XL'],
      stock: 25,
      rating: 4.8,
      featured: true,
      inStock: true
    },
    {
      id: '2',
      name: 'Sac à main en cuir',
      description: 'Sac élégant en cuir véritable',
      price: 25000,
      category: 'sacs',
      images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400'],
      sizes: ['Unique'],
      stock: 15,
      rating: 4.9,
      featured: true,
      inStock: true
    },
    {
      id: '3',
      name: 'Collier doré',
      description: 'Collier élégant en doré',
      price: 8000,
      category: 'bijoux',
      images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400'],
      sizes: ['Unique'],
      stock: 30,
      rating: 4.7,
      featured: false,
      inStock: true
    },
    {
      id: '4',
      name: 'T-shirt basique',
      description: 'T-shirt confortable en coton',
      price: 5000,
      category: 'tops',
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
      sizes: ['S', 'M', 'L', 'XL'],
      stock: 50,
      rating: 4.5,
      featured: false,
      inStock: true
    },
    {
      id: '5',
      name: 'Chaussures élégantes',
      description: 'Chaussures élégantes pour toutes occasions',
      price: 35000,
      category: 'chaussures',
      images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'],
      sizes: ['36', '37', '38', '39', '40'],
      stock: 20,
      rating: 4.6,
      featured: true,
      inStock: true
    }
  ],
  orders: [],
  deliveries: [],
  clients: [],
  settings: {
    siteName: 'BS Boutique CI',
    siteDescription: 'Votre boutique de mode en ligne en Côte d\'Ivoire',
    contactEmail: 'contact@bsboutiqueci.com',
    contactPhone: '+225 27 22 49 96 96',
    address: 'Abidjan, Côte d\'Ivoire',
    currency: 'CFA',
    freeShippingThreshold: 25000,
    maintenanceMode: false,
    notifications: {
      newOrders: true,
      lowStock: true,
      customerMessages: true
    }
  },
  statistics: {
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 5
  },
  promotions: []
};

// Créer le dossier data s'il n'existe pas
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Lire les données
export function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
    return initialData;
  } catch (error) {
    console.error('Error reading data:', error);
    return initialData;
  }
}

// Écrire les données
export function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
}

// Initialiser les données si le fichier n'existe pas
export function initializeData() {
  if (!fs.existsSync(DATA_FILE)) {
    writeData(initialData);
    console.log('✅ Data file initialized');
  } else {
    console.log('✅ Data file exists');
  }
}

