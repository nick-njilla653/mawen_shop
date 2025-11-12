'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/components/ui/ProductCard'
import FilterSidebar from '@/components/catalogue/FilterSidebar'
import ProductSort from '@/components/catalogue/ProductSort'
import { useProducts } from '@/hooks/useProducts'

export default function CataloguePage() {
  const searchParams = useSearchParams()
  const { products, getProductsByCategory, searchProducts } = useProducts()
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [sortBy, setSortBy] = useState('featured')
  const [filters, setFilters] = useState({
    availability: 'all',
    priceRange: [0, 50000] as [number, number],
    size: 'all'
  })

  const category = searchParams.get('category')
  const search = searchParams.get('search')

  // Fonction de filtrage mémorisée
  const filterProducts = useCallback(() => {
    if (!products || products.length === 0) {
      setFilteredProducts([])
      return
    }

    let result = [...products]

    try {
      // Filtrer par catégorie
      if (category) {
        result = getProductsByCategory(category)
      }

      // Filtrer par recherche
      if (search) {
        result = searchProducts(search)
      }

      // Appliquer les filtres
      if (filters.availability !== 'all') {
        result = result.filter(product => 
          filters.availability === 'inStock' ? product.inStock : !product.inStock
        )
      }

      result = result.filter(product => 
        product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
      )

      // Appliquer le tri
      switch (sortBy) {
        case 'price-low':
          result = [...result].sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          result = [...result].sort((a, b) => b.price - a.price)
          break
        case 'name':
          result = [...result].sort((a, b) => a.name.localeCompare(b.name))
          break
        case 'rating':
          result = [...result].sort((a, b) => (b.rating || 0) - (a.rating || 0))
          break
        default:
          // Tri par défaut (featured)
          result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
          break
      }

      setFilteredProducts(result)
    } catch (error) {
      console.error('Erreur lors du filtrage des produits:', error)
      setFilteredProducts([])
    }
  }, [products, category, search, filters, sortBy, getProductsByCategory, searchProducts])

  // useEffect simplifié
  useEffect(() => {
    filterProducts()
  }, [filterProducts])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4 uppercase tracking-wider">
            {category ? category.toUpperCase() : 'CATALOGUE'}
          </h1>
          {search && (
            <p className="text-gray-600 text-lg">
              Résultats pour "{search}" : {filteredProducts.length} produit(s)
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filtres */}
          <div className="lg:w-1/4">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Contenu principal */}
          <div className="lg:w-3/4">
            {/* Tri et résultats */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <p className="text-gray-600 text-lg">
                {filteredProducts.length} produit(s) trouvé(s)
              </p>
              <ProductSort sortBy={sortBy} setSortBy={setSortBy} />
            </div>

            {/* Grille de produits */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  Aucun produit trouvé avec ces critères.
                </p>
                {category && (
                  <p className="text-gray-500 mt-2">
                    Aucun produit dans la catégorie "{category}"
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
} 