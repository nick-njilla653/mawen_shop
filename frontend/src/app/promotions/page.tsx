'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAdmin } from '@/contexts/AdminContext'

export default function PromotionsPage() {
  const { getActivePromotions } = useAdmin()
  const activePromotions = getActivePromotions()
  const [filterType, setFilterType] = useState('all')

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const getTimeRemaining = (endDate: string) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return null
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (days > 0) return `${days}j ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const filteredPromotions = activePromotions.filter(promotion => {
    if (filterType === 'all') return true
    if (filterType === 'percentage') return promotion.discountType === 'percentage'
    if (filterType === 'fixed') return promotion.discountType === 'fixed'
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <div className="bg-black text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 uppercase tracking-wider">
            🎉 PROMOTIONS
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez nos offres spéciales et économisez sur vos achats préférés
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center mb-8">
          <div className="flex bg-white rounded-lg shadow-md overflow-hidden">
            <button
              onClick={() => setFilterType('all')}
              className={`px-6 py-3 font-bold uppercase tracking-wider transition-colors ${
                filterType === 'all' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              Toutes
            </button>
            <button
              onClick={() => setFilterType('percentage')}
              className={`px-6 py-3 font-bold uppercase tracking-wider transition-colors ${
                filterType === 'percentage' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              Pourcentages
            </button>
            <button
              onClick={() => setFilterType('fixed')}
              className={`px-6 py-3 font-bold uppercase tracking-wider transition-colors ${
                filterType === 'fixed' 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              Montants fixes
            </button>
          </div>
        </div>

        {/* Grille des promotions */}
        {filteredPromotions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPromotions.map((promotion) => {
              const timeRemaining = getTimeRemaining(promotion.endDate)
              
              return (
                <div 
                  key={promotion.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* En-tête de la promotion */}
                  <div className="relative h-48 bg-gradient-to-br from-pink-400 to-purple-500">
                    {/* Badge de réduction */}
                    <div className="absolute top-4 right-4 bg-white text-black px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                      {promotion.discountType === 'percentage' 
                        ? `-${promotion.discountValue}%` 
                        : `-${promotion.discountValue.toLocaleString()} CFA`
                      }
                    </div>
                    
                    {/* Compteur de temps */}
                    {timeRemaining && (
                      <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        ⏰ {timeRemaining}
                      </div>
                    )}
                    
                    {/* Icône de promotion */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl">🎉</span>
                    </div>
                  </div>
                  
                  {/* Contenu */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-black">
                      {promotion.name}
                    </h3>
                    
                    <p className="text-gray-600 mb-4">
                      {promotion.description}
                    </p>
                    
                    {/* Détails */}
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Période :</span>
                        <span className="font-medium">
                          {formatDate(promotion.startDate)} - {formatDate(promotion.endDate)}
                        </span>
                      </div>
                      
                      {promotion.minOrderAmount && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Minimum :</span>
                          <span className="font-medium">
                            {promotion.minOrderAmount.toLocaleString()} CFA
                          </span>
                        </div>
                      )}
                      
                      {promotion.maxDiscount && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Max. réduction :</span>
                          <span className="font-medium">
                            {promotion.maxDiscount.toLocaleString()} CFA
                          </span>
                        </div>
                      )}
                      
                      {promotion.usageLimit && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Utilisations :</span>
                          <span className="font-medium">
                            {promotion.currentUsage}/{promotion.usageLimit}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Barre de progression */}
                    {promotion.usageLimit && (
                      <div className="mb-6">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Utilisations</span>
                          <span>{Math.round((promotion.currentUsage / promotion.usageLimit) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-black h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min((promotion.currentUsage / promotion.usageLimit) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {/* Bouton d'action */}
                    <Link 
                      href="/catalogue"
                      className="block w-full bg-black text-white text-center py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-lg"
                    >
                      En profiter maintenant
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-bold mb-2 text-black">
              Aucune promotion disponible
            </h3>
            <p className="text-gray-600 mb-6">
              Il n'y a actuellement aucune promotion correspondant à vos critères.
            </p>
            <Link 
              href="/catalogue"
              className="inline-block bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-lg"
            >
              Voir nos produits
            </Link>
          </div>
        )}
      </div>

      {/* Section d'information */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 text-black uppercase tracking-wider">
              Comment fonctionnent nos promotions ?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-2 text-black">Sélectionnez</h3>
                <p className="text-gray-600">
                  Choisissez parmi nos promotions actives selon vos besoins
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="text-xl font-bold mb-2 text-black">Achetez</h3>
                <p className="text-gray-600">
                  Ajoutez vos produits au panier et profitez automatiquement des réductions
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-bold mb-2 text-black">Économisez</h3>
                <p className="text-gray-600">
                  Les réductions sont appliquées automatiquement lors du paiement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 