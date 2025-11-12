'use client'

import React from 'react'
import Link from 'next/link'
import HeroBanner from '@/components/home/HeroBanner'
import CollectionsCarousel from '@/components/home/CollectionsCarousel'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import PromoSection from '@/components/home/PromoSection'
import PromotionsDisplay from '@/components/home/PromotionsDisplay'
import FAQ from '@/components/home/FAQ'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Carrousel de collections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-black uppercase tracking-wider">
            NOS COLLECTIONS
          </h2>
          <CollectionsCarousel />
        </div>
      </section>

      {/* Promotions actives */}
      <PromotionsDisplay />

      {/* Section promotionnelle */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <PromoSection />
        </div>
      </section>

      {/* Produits vedettes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-black uppercase tracking-wider">
            PRODUITS VEDETTES
          </h2>
          <FeaturedProducts />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-black uppercase tracking-wider">
            QUESTIONS FRÉQUENTES
          </h2>
          <FAQ />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-black uppercase tracking-wider">
            Restez Informé
          </h2>
          <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
            Inscrivez-vous à notre newsletter pour recevoir nos dernières offres et nouveautés
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Votre email"
              className="flex-1 px-6 py-4 text-black border-2 border-black focus:outline-none focus:border-gray-600"
            />
            <button className="bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors">
              S'inscrire
            </button>
          </div>
        </div>
      </section>

      {/* Moyens de paiement */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-6 text-black uppercase tracking-wider">
            Moyens de Paiement Acceptés
          </h3>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="bg-gray-100 px-4 py-2 rounded">Wave</div>
            <div className="bg-gray-100 px-4 py-2 rounded">Orange Money</div>
            <div className="bg-gray-100 px-4 py-2 rounded">MTN MoMo</div>
            <div className="bg-gray-100 px-4 py-2 rounded">Carte bancaire</div>
            <div className="bg-gray-100 px-4 py-2 rounded">Paiement à la livraison</div>
          </div>
        </div>
      </section>
    </div>
  )
} 