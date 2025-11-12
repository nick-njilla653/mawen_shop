'use client'

import React from 'react'
import Link from 'next/link'

const PromoSection = () => {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-2xl">⏰</span>
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider text-white">
          ATTENTION, ÇA PART VITE !
        </h2>
        <span className="text-2xl">⚡</span>
      </div>
      
      <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
        Découvrez nos offres limitées et nos produits en promotion. 
        Des réductions exclusives qui ne durent pas longtemps !
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <Link 
          href="/promotions" 
          className="bg-white text-black px-10 py-4 font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors text-lg"
        >
          VOIR LES PROMOTIONS
        </Link>
        <Link 
          href="/catalogue" 
          className="border-2 border-white text-white px-10 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors text-lg"
        >
          TOUS NOS PRODUITS
        </Link>
      </div>
      
      {/* Compteur de temps (simulation) */}
      <div className="mt-8 flex justify-center">
        <div className="bg-white text-black px-6 py-3">
          <div className="text-sm font-bold uppercase tracking-wider">Offre se termine dans</div>
          <div className="text-2xl font-bold">23:45:12</div>
        </div>
      </div>
    </div>
  )
}

export default PromoSection 