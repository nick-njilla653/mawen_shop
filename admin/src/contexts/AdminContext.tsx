'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'

// Types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  images: string[]
  sizes: string[]
  stock: number
  rating?: number
  featured: boolean
  inStock: boolean
}

export interface Promotion {
  id: string
  name: string
  description: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  startDate: string
  endDate: string
  isActive: boolean
  products: string[] // IDs des produits concernés
  categories: string[] // Catégories concernées
  minOrderAmount?: number
  maxDiscount?: number
  usageLimit?: number
  currentUsage: number
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: Array<{
    productId: string
    name: string
    price: number
    quantity: number
    size: string
  }>
  total: number
  status: 'En attente' | 'En cours' | 'Livré' | 'Annulé'
  paymentMethod: string
  date: string
  address: string
}

export interface Delivery {
  id: string
  orderId: string
  customerName: string
  customerPhone: string
  address: string
  trackingNumber: string
  courier: string
  courierPhone: string
  estimatedDelivery: string
  actualDelivery?: string
  status: 'En attente' | 'En cours' | 'Livré' | 'Problème'
}

export interface Client {
  id: number
  name: string
  email: string
  phone: string
  totalOrders: number
  totalSpent: number
  lastOrder: string
  status: 'Actif' | 'Inactif'
  registrationDate: string
}

export interface Settings {
  siteName: string
  siteDescription: string
  contactEmail: string
  contactPhone: string
  address: string
  currency: string
  freeShippingThreshold: number
  maintenanceMode: boolean
  notifications: {
    newOrders: boolean
    lowStock: boolean
    customerMessages: boolean
  }
}

// État initial
interface AdminState {
  products: Product[]
  orders: Order[]
  deliveries: Delivery[]
  clients: Client[]
  settings: Settings
  statistics: {
    totalSales: number
    totalOrders: number
    totalCustomers: number
    totalProducts: number
  }
  promotions: Promotion[]
}

const initialState: AdminState = {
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
  orders: [
    {
      id: 'ORD-001',
      customerName: 'Marie Konan',
      customerEmail: 'marie.konan@email.com',
      customerPhone: '+225 07 12 34 56 78',
      items: [
        { productId: '1', name: 'Robe d\'été légère', price: 15000, quantity: 1, size: 'M' },
        { productId: '3', name: 'Collier doré', price: 8000, quantity: 1, size: 'Unique' }
      ],
      total: 23000,
      status: 'En attente',
      paymentMethod: 'Wave',
      date: '2024-01-15',
      address: 'Abidjan, Cocody'
    },
    {
      id: 'ORD-002',
      customerName: 'Jean Kouassi',
      customerEmail: 'jean.kouassi@email.com',
      customerPhone: '+225 05 98 76 54 32',
      items: [
        { productId: '2', name: 'Sac à main en cuir', price: 25000, quantity: 1, size: 'Unique' }
      ],
      total: 25000,
      status: 'En cours',
      paymentMethod: 'Orange Money',
      date: '2024-01-15',
      address: 'Abidjan, Marcory'
    },
    {
      id: 'ORD-003',
      customerName: 'Fatou Diallo',
      customerEmail: 'fatou.diallo@email.com',
      customerPhone: '+225 01 23 45 67 89',
      items: [
        { productId: '5', name: 'Chaussures élégantes', price: 35000, quantity: 1, size: '38' },
        { productId: '4', name: 'T-shirt basique', price: 5000, quantity: 2, size: 'L' }
      ],
      total: 45000,
      status: 'Livré',
      paymentMethod: 'Carte bancaire',
      date: '2024-01-14',
      address: 'Abidjan, Plateau'
    }
  ],
  deliveries: [
    {
      id: 'DEL-001',
      orderId: 'ORD-001',
      customerName: 'Marie Konan',
      customerPhone: '+225 07 12 34 56 78',
      address: 'Abidjan, Cocody',
      trackingNumber: 'TRK-001-2024',
      courier: 'Express Delivery CI',
      courierPhone: '+225 27 22 49 96 96',
      estimatedDelivery: '2024-01-17',
      status: 'En attente'
    },
    {
      id: 'DEL-002',
      orderId: 'ORD-002',
      customerName: 'Jean Kouassi',
      customerPhone: '+225 05 98 76 54 32',
      address: 'Abidjan, Marcory',
      trackingNumber: 'TRK-002-2024',
      courier: 'Fast Delivery CI',
      courierPhone: '+225 27 22 49 96 97',
      estimatedDelivery: '2024-01-16',
      status: 'En cours'
    },
    {
      id: 'DEL-003',
      orderId: 'ORD-003',
      customerName: 'Fatou Diallo',
      customerPhone: '+225 01 23 45 67 89',
      address: 'Abidjan, Plateau',
      trackingNumber: 'TRK-003-2024',
      courier: 'Express Delivery CI',
      courierPhone: '+225 27 22 49 96 96',
      estimatedDelivery: '2024-01-15',
      actualDelivery: '2024-01-15',
      status: 'Livré'
    }
  ],
  clients: [
    {
      id: 1,
      name: 'Marie Konan',
      email: 'marie.konan@email.com',
      phone: '+225 07 12 34 56 78',
      totalOrders: 5,
      totalSpent: 125000,
      lastOrder: '2024-01-15',
      status: 'Actif',
      registrationDate: '2023-06-15'
    },
    {
      id: 2,
      name: 'Jean Kouassi',
      email: 'jean.kouassi@email.com',
      phone: '+225 05 98 76 54 32',
      totalOrders: 3,
      totalSpent: 67000,
      lastOrder: '2024-01-15',
      status: 'Actif',
      registrationDate: '2023-08-22'
    },
    {
      id: 3,
      name: 'Fatou Diallo',
      email: 'fatou.diallo@email.com',
      phone: '+225 01 23 45 67 89',
      totalOrders: 8,
      totalSpent: 234000,
      lastOrder: '2024-01-14',
      status: 'Actif',
      registrationDate: '2023-03-10'
    },
    {
      id: 4,
      name: 'Pierre Yao',
      email: 'pierre.yao@email.com',
      phone: '+225 09 87 65 43 21',
      totalOrders: 2,
      totalSpent: 45000,
      lastOrder: '2024-01-12',
      status: 'Inactif',
      registrationDate: '2023-11-05'
    }
  ],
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
    totalSales: 2450000,
    totalOrders: 156,
    totalCustomers: 89,
    totalProducts: 234
  },
  promotions: [
    {
      id: '1',
      name: 'Promotion Été -30%',
      description: 'Réduction de 30% sur toute la collection été',
      discountType: 'percentage',
      discountValue: 30,
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      isActive: true,
      products: ['1', '4'],
      categories: ['robes', 'tops'],
      minOrderAmount: 15000,
      maxDiscount: 5000,
      usageLimit: 100,
      currentUsage: 45,
      createdAt: '2024-05-15',
      updatedAt: '2024-05-15'
    },
    {
      id: '2',
      name: 'Livraison Gratuite',
      description: 'Livraison gratuite pour toute commande supérieure à 25 000 CFA',
      discountType: 'fixed',
      discountValue: 2000,
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      isActive: true,
      products: [],
      categories: [],
      minOrderAmount: 25000,
      usageLimit: 500,
      currentUsage: 123,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01'
    },
    {
      id: '3',
      name: 'Nouveautés -20%',
      description: '20% de réduction sur les nouveaux produits',
      discountType: 'percentage',
      discountValue: 20,
      startDate: '2024-05-01',
      endDate: '2024-06-30',
      isActive: false,
      products: ['5'],
      categories: ['chaussures'],
      usageLimit: 50,
      currentUsage: 12,
      createdAt: '2024-04-20',
      updatedAt: '2024-04-20'
    }
  ]
}

// Actions
type AdminAction =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'ADD_PROMOTION'; payload: Promotion }
  | { type: 'UPDATE_PROMOTION'; payload: Promotion }
  | { type: 'DELETE_PROMOTION'; payload: string }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: Order['status'] } }
  | { type: 'UPDATE_DELIVERY_STATUS'; payload: { deliveryId: string; status: Delivery['status'] } }
  | { type: 'ADD_DELIVERY'; payload: Delivery }
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> }
  | { type: 'LOAD_DATA'; payload: AdminState }

// Reducer
const adminReducer = (state: AdminState, action: AdminAction): AdminState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      }
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p => 
          p.id === action.payload.id ? action.payload : p
        )
      }
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      }
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        statistics: {
          ...state.statistics,
          totalOrders: state.statistics.totalOrders + 1,
          totalSales: state.statistics.totalSales + action.payload.total
        }
      }
    
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(o => 
          o.id === action.payload.orderId 
            ? { ...o, status: action.payload.status }
            : o
        )
      }
    
    case 'ADD_DELIVERY':
      return {
        ...state,
        deliveries: [...state.deliveries, action.payload]
      }
    
    case 'UPDATE_DELIVERY_STATUS':
      return {
        ...state,
        deliveries: state.deliveries.map(d => 
          d.id === action.payload.deliveryId 
            ? { ...d, status: action.payload.status }
            : d
        )
      }
    
    case 'ADD_CLIENT':
      return {
        ...state,
        clients: [...state.clients, action.payload]
      }
    
    case 'UPDATE_CLIENT':
      return {
        ...state,
        clients: state.clients.map(c => 
          c.id === action.payload.id ? action.payload : c
        )
      }
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    
    case 'LOAD_DATA':
      return action.payload
    
    case 'ADD_PROMOTION':
      return {
        ...state,
        promotions: [...state.promotions, action.payload]
      }
    
    case 'UPDATE_PROMOTION':
      return {
        ...state,
        promotions: state.promotions.map(p => 
          p.id === action.payload.id ? action.payload : p
        )
      }
    
    case 'DELETE_PROMOTION':
      return {
        ...state,
        promotions: state.promotions.filter(p => p.id !== action.payload)
      }
    
    default:
      return state
  }
}

// Context
interface AdminContextType {
  state: AdminState
  addProduct: (productData: Omit<Product, 'id'>) => void
  updateProduct: (product: Product) => void
  deleteProduct: (productId: string) => void
  addPromotion: (promotionData: Omit<Promotion, 'id' | 'createdAt' | 'updatedAt' | 'currentUsage'>) => void
  updatePromotion: (promotion: Promotion) => void
  deletePromotion: (promotionId: string) => void
  getActivePromotions: () => Promotion[]
  getPromotionsByProduct: (productId: string) => Promotion[]
  getPromotionsByCategory: (category: string) => Promotion[]
  addOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => void
  updateOrderStatus: (orderId: string, status: Order['status']) => void
  addDelivery: (deliveryData: Omit<Delivery, 'id'>) => void
  updateDeliveryStatus: (deliveryId: string, status: Delivery['status']) => void
  addClient: (clientData: Omit<Client, 'id'>) => void
  updateClient: (client: Client) => void
  updateSettings: (settings: Partial<Settings>) => void
  getLowStockProducts: () => Product[]
  getRecentOrders: (limit?: number) => Order[]
  getTopSellingProducts: (limit?: number) => Product[]
  getStatistics: () => any
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

// Fonctions utilitaires pour le site principal
export const getFeaturedProducts = (products: Product[]) => {
  return products.filter(product => product.featured).slice(0, 4)
}

export const getProductsByCategory = (products: Product[], category: string) => {
  return products.filter(product => product.category === category)
}

export const searchProducts = (products: Product[], query: string) => {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  )
}

export const getCategories = (products: Product[]) => {
  const categories = Array.from(new Set(products.map(product => product.category)))
  return categories.map(category => ({
    name: category.toUpperCase(),
    href: `/catalogue?category=${category}`,
    count: products.filter(p => p.category === category).length
  }))
}

const AdminProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(adminReducer, initialState)

  // Charger les données depuis localStorage au démarrage
  useEffect(() => {
    const savedData = localStorage.getItem('adminData')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: 'LOAD_DATA', payload: parsedData })
      } catch (error) {
        console.error('Erreur lors du chargement des données admin:', error)
      }
    }
  }, [])

  // Sauvegarder les données dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('adminData', JSON.stringify(state))
    // Déclencher un événement personnalisé pour synchroniser avec d'autres onglets/applications
    window.dispatchEvent(new CustomEvent('adminDataUpdated', { detail: state }))
  }, [state])

  // Écouter les changements de localStorage depuis d'autres onglets/applications
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'adminData' && e.newValue) {
        try {
          const parsedData = JSON.parse(e.newValue)
          dispatch({ type: 'LOAD_DATA', payload: parsedData })
        } catch (error) {
          console.error('Erreur lors de la synchronisation des données:', error)
        }
      }
    }

    const handleCustomEvent = (e: CustomEvent) => {
      // Éviter les boucles infinies en vérifiant si les données sont différentes
      if (JSON.stringify(e.detail) !== JSON.stringify(state)) {
        dispatch({ type: 'LOAD_DATA', payload: e.detail })
      }
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('adminDataUpdated', handleCustomEvent as EventListener)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('adminDataUpdated', handleCustomEvent as EventListener)
    }
  }, [state])

  // Fonctions utilitaires
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString()
    }
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct })
  }

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product })
  }

  const deleteProduct = (productId: string) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: productId })
  }

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    // Générer un ID de commande unique
    const orderId = `ORD-${Date.now()}`
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      status: 'En attente'
    }
    dispatch({ type: 'ADD_ORDER', payload: newOrder })
    
    // Vérifier si le client existe, sinon l'ajouter
    const existingClient = state.clients.find(c => c.email === orderData.customerEmail)
    if (!existingClient) {
      const newClient: Client = {
        id: Math.max(0, ...state.clients.map(c => c.id)) + 1,
        name: orderData.customerName,
        email: orderData.customerEmail,
        phone: orderData.customerPhone,
        totalOrders: 1,
        totalSpent: orderData.total,
        lastOrder: newOrder.date,
        status: 'Actif',
        registrationDate: newOrder.date
      }
      dispatch({ type: 'ADD_CLIENT', payload: newClient })
    } else {
      // Mettre à jour le client existant
      const updatedClient: Client = {
        ...existingClient,
        totalOrders: existingClient.totalOrders + 1,
        totalSpent: existingClient.totalSpent + orderData.total,
        lastOrder: newOrder.date,
        status: 'Actif'
      }
      dispatch({ type: 'UPDATE_CLIENT', payload: updatedClient })
    }
    
    // Mettre à jour le stock des produits
    orderData.items.forEach(item => {
      const product = state.products.find(p => p.id === item.productId)
      if (product) {
        const updatedProduct = {
          ...product,
          stock: Math.max(0, product.stock - item.quantity),
          inStock: Math.max(0, product.stock - item.quantity) > 0
        }
        dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct })
      }
    })
  }

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } })
  }

  const addDelivery = (deliveryData: Omit<Delivery, 'id'>) => {
    const deliveryId = `DEL-${Date.now()}`
    const newDelivery: Delivery = {
      ...deliveryData,
      id: deliveryId
    }
    dispatch({ type: 'ADD_DELIVERY', payload: newDelivery })
  }

  const updateDeliveryStatus = (deliveryId: string, status: Delivery['status']) => {
    dispatch({ type: 'UPDATE_DELIVERY_STATUS', payload: { deliveryId, status } })
  }

  const addClient = (clientData: Omit<Client, 'id'>) => {
    const newClient: Client = {
      ...clientData,
      id: Math.max(...state.clients.map(c => c.id)) + 1
    }
    dispatch({ type: 'ADD_CLIENT', payload: newClient })
  }

  const updateClient = (client: Client) => {
    dispatch({ type: 'UPDATE_CLIENT', payload: client })
  }

  const updateSettings = (settings: Partial<Settings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings })
  }

  const addPromotion = (promotionData: Omit<Promotion, 'id' | 'createdAt' | 'updatedAt' | 'currentUsage'>) => {
    const newPromotion: Promotion = {
      ...promotionData,
      id: Date.now().toString(),
      currentUsage: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    dispatch({ type: 'ADD_PROMOTION', payload: newPromotion })
  }

  const updatePromotion = (promotion: Promotion) => {
    const updatedPromotion = {
      ...promotion,
      updatedAt: new Date().toISOString().split('T')[0]
    }
    dispatch({ type: 'UPDATE_PROMOTION', payload: updatedPromotion })
  }

  const deletePromotion = (promotionId: string) => {
    dispatch({ type: 'DELETE_PROMOTION', payload: promotionId })
  }

  const getActivePromotions = () => {
    const now = new Date().toISOString().split('T')[0]
    return state.promotions.filter(p => 
      p.isActive && 
      p.startDate <= now && 
      p.endDate >= now &&
      (p.usageLimit === undefined || p.currentUsage < p.usageLimit)
    )
  }

  const getPromotionsByProduct = (productId: string) => {
    return getActivePromotions().filter(p => 
      p.products.includes(productId) || 
      p.products.length === 0 // Promotions globales
    )
  }

  const getPromotionsByCategory = (category: string) => {
    return getActivePromotions().filter(p => 
      p.categories.includes(category) || 
      p.categories.length === 0 // Promotions globales
    )
  }

  const getLowStockProducts = () => {
    return state.products.filter(p => p.stock <= 5)
  }

  const getRecentOrders = (limit = 5) => {
    return state.orders
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit)
  }

  const getTopSellingProducts = (limit = 5) => {
    // Simulation basée sur les produits vedettes
    return state.products
      .filter(p => p.featured)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, limit)
  }

  const getStatistics = () => {
    const lowStockProducts = getLowStockProducts().length
    const pendingOrders = state.orders.filter(o => o.status === 'En attente').length

    return {
      totalSales: state.statistics.totalSales,
      totalOrders: state.statistics.totalOrders,
      totalCustomers: state.statistics.totalCustomers,
      totalProducts: state.statistics.totalProducts,
      lowStockProducts,
      pendingOrders
    }
  }

  const value: AdminContextType = {
    state,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    addOrder,
    addDelivery,
    updateDeliveryStatus,
    addClient,
    updateClient,
    updateSettings,
    getLowStockProducts,
    getRecentOrders,
    getTopSellingProducts,
    getStatistics,
    addPromotion,
    updatePromotion,
    deletePromotion,
    getActivePromotions,
    getPromotionsByProduct,
    getPromotionsByCategory
  }

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  )
}

// Hook
export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}

// Export AdminProvider
export { AdminProvider } 