'use client'

import React from 'react'

interface ProductSortProps {
  sortBy: string
  setSortBy: (sortBy: string) => void
}

const ProductSort: React.FC<ProductSortProps> = ({ sortBy, setSortBy }) => {
  return (
    <div className="flex items-center gap-2">
      <label className="font-medium text-gray-700">
        Trier par :
      </label>
      <div className="relative">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        >
          <option value="featured">Meilleures ventes</option>
          <option value="price-low">Prix croissant</option>
          <option value="price-high">Prix décroissant</option>
          <option value="name">Ordre alphabétique</option>
          <option value="rating">Meilleur score</option>
        </select>
        <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">▼</span>
      </div>
    </div>
  )
}

export default ProductSort 