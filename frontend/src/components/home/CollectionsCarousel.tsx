'use client'

import React from 'react'
import Link from 'next/link'
import { useProducts } from '@/hooks/useProducts'

const CollectionsCarousel = () => {
  const { categories } = useProducts()

  // Images par catégorie
  const categoryImages = {
    'ROBES': 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'TOPS': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'SACS': 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'BIJOUX': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'CHAUSSURES': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.slice(0, 4).map((category, index) => (
        <Link
          key={index}
          href={category.href}
          className="group relative overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
        >
          <div className="relative h-80">
            {/* Image de fond */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ 
                backgroundImage: `url('${categoryImages[category.name as keyof typeof categoryImages] || categoryImages['TOPS']}')` 
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>
            </div>
            
            {/* Contenu */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
              <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-wider mb-2">
                {category.name}
              </h3>
              <p className="text-lg opacity-90 mb-4">
                {category.count} articles
              </p>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-white text-black px-4 py-2 font-bold uppercase tracking-wider">
                  DÉCOUVRIR
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default CollectionsCarousel 