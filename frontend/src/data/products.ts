import { Product } from '@/components/ui/ProductCard'

export const products: Product[] = [
  {
    id: '1',
    name: 'Robe moulante tricotée à imprimé pour les vacances',
    price: 15000,
    originalPrice: 20000,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'robes',
    rating: 4.5
  },
  {
    id: '2',
    name: 'Top en soie avec col en V',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'tops',
    rating: 4.2
  },
  {
    id: '3',
    name: 'Ensemble pantalon et chemise élégant',
    price: 25000,
    originalPrice: 30000,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'ensembles',
    rating: 4.8
  },
  {
    id: '4',
    name: 'Sac à main en cuir véritable',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: false,
    category: 'sacs',
    rating: 4.6
  },
  {
    id: '5',
    name: 'Collier doré avec pendentif',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'bijoux',
    rating: 4.3
  },
  {
    id: '6',
    name: 'Robe d\'été légère et confortable',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'robes',
    rating: 4.7
  },
  {
    id: '7',
    name: 'Chemise en coton bio',
    price: 9500,
    originalPrice: 12000,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'tops',
    rating: 4.4
  },
  {
    id: '8',
    name: 'Bracelet en argent sterling',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    inStock: true,
    category: 'bijoux',
    rating: 4.1
  }
]

export const featuredProducts = products.filter(product => product.rating && product.rating >= 4.5)

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category)
}

export const getProductById = (id: string) => {
  return products.find(product => product.id === id)
}

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  )
} 