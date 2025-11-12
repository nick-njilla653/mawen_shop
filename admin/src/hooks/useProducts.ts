'use client'

import { useCallback } from 'react'
import { useAdmin } from '@/contexts/AdminContext'
import { getFeaturedProducts, getProductsByCategory, searchProducts, getCategories } from '@/contexts/AdminContext'

export const useProducts = () => {
  const { state } = useAdmin()
  
  // S'assurer que les produits existent
  const products = state?.products || []
  
  const getProductsByCategoryMemo = useCallback((category: string) => {
    try {
      return getProductsByCategory(products, category)
    } catch (error) {
      console.error('Erreur lors du filtrage par catégorie:', error)
      return []
    }
  }, [products])

  const searchProductsMemo = useCallback((query: string) => {
    try {
      return searchProducts(products, query)
    } catch (error) {
      console.error('Erreur lors de la recherche:', error)
      return []
    }
  }, [products])

  const categories = getCategories(products)
  const featuredProducts = getFeaturedProducts(products)
  
  return {
    products,
    featuredProducts,
    getProductsByCategory: getProductsByCategoryMemo,
    searchProducts: searchProductsMemo,
    categories
  }
} 