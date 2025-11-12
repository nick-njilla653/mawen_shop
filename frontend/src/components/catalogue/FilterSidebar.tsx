'use client'

import React from 'react'

interface FilterSidebarProps {
  filters: {
    availability: string
    priceRange: [number, number]
    size: string
  }
  setFilters: (filters: any) => void
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters }) => {
  const handleAvailabilityChange = (value: string) => {
    setFilters({ ...filters, availability: value })
  }

  const handlePriceChange = (min: number, max: number) => {
    setFilters({ ...filters, priceRange: [min, max] })
  }

  const handleSizeChange = (value: string) => {
    setFilters({ ...filters, size: value })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">🔍</span>
        <h3 className="text-lg font-bold uppercase tracking-wider text-black">FILTRES</h3>
      </div>

      {/* Disponibilité */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-black">DISPONIBILITÉ</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="availability"
              value="all"
              checked={filters.availability === 'all'}
              onChange={(e) => handleAvailabilityChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">Tous les produits</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="availability"
              value="inStock"
              checked={filters.availability === 'inStock'}
              onChange={(e) => handleAvailabilityChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">En stock</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="availability"
              value="outOfStock"
              checked={filters.availability === 'outOfStock'}
              onChange={(e) => handleAvailabilityChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">En rupture</span>
          </label>
        </div>
      </div>

      {/* Prix */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-black">PRIX</h4>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(Number(e.target.value), filters.priceRange[1])}
              className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(filters.priceRange[0], Number(e.target.value))}
              className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>0 CFA</span>
            <span>50 000 CFA</span>
          </div>
        </div>
      </div>

      {/* Tailles */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-black">TAILLES</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              value="all"
              checked={filters.size === 'all'}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">Toutes les tailles</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              value="S"
              checked={filters.size === 'S'}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">S</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              value="M"
              checked={filters.size === 'M'}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">M</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              value="L"
              checked={filters.size === 'L'}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">L</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              value="XL"
              checked={filters.size === 'XL'}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="text-black"
            />
            <span className="text-gray-700">XL</span>
          </label>
        </div>
      </div>

      {/* Réinitialiser les filtres */}
      <button
        onClick={() => setFilters({
          availability: 'all',
          priceRange: [0, 50000],
          size: 'all'
        })}
        className="w-full bg-black text-white py-2 px-4 rounded-md font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
      >
        Réinitialiser
      </button>
    </div>
  )
}

export default FilterSidebar 