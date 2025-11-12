'use client'

import React from 'react'
import Link from 'next/link'
import { useProducts } from '@/hooks/useProducts'

const FeaturedProducts = () => {
  const { featuredProducts } = useProducts()

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map((product) => (
          <div key={product.id} className="bg-white overflow-hidden group">
            <div className="relative">
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {!product.inStock && (
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm font-bold uppercase">
                  Épuisé
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-black mb-2 text-lg">{product.name}</h3>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl font-bold text-black">
                  {product.price.toLocaleString()} CFA
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    {product.originalPrice.toLocaleString()} CFA
                  </span>
                )}
              </div>
              <Link 
                href={`/produit/${product.id}`}
                className="block w-full bg-black text-white text-center py-3 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Ajouter au panier
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link 
          href="/catalogue"
          className="inline-block bg-black text-white px-10 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors text-lg"
        >
          Voir tous les produits
        </Link>
      </div>
    </div>
  )
}

export default FeaturedProducts 