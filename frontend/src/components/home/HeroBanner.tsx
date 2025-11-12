'use client'

import React from 'react'
import Link from 'next/link'

const HeroBanner = () => {
  return (
    <section className="relative h-[600px] bg-gradient-to-r from-pink-100 to-purple-100 overflow-hidden">
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 uppercase tracking-wider">
            DÉCOUVREZ NOTRE
            <br />
            <span className="text-pink-300">COLLECTION ÉTÉ</span>
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto font-light">
            Des vêtements tendance et des accessoires élégants pour toutes les occasions.
            Livraison gratuite en Côte d'Ivoire.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/catalogue" 
              className="bg-black text-white px-10 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors text-lg"
            >
              TOUS NOS PRODUITS
            </Link>
            <Link 
              href="/promotions" 
              className="border-2 border-white text-white px-10 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors text-lg"
            >
              PROMOTIONS
            </Link>
          </div>
        </div>
      </div>

      {/* Badge promotionnel */}
      <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 font-bold uppercase tracking-wider text-sm">
        ⚡ ATTENTION, ÇA PART VITE !
      </div>
    </section>
  )
}

export default HeroBanner 