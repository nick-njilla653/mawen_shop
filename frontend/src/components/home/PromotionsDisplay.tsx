'use client'

import React from 'react'
import Link from 'next/link'
import { useAdmin } from '@/contexts/AdminContext'

const PromotionsDisplay = () => {
  const { getActivePromotions } = useAdmin()
  const activePromotions = getActivePromotions()

  if (activePromotions.length === 0) {
    return null
  }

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

  return (
    <section className="py-8 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold uppercase tracking-wider mb-2">
            🎉 PROMOTIONS ACTIVES
          </h2>
          <p className="text-gray-300">
            Profitez de nos offres spéciales limitées dans le temps !
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePromotions.slice(0, 3).map((promotion) => {
            const timeRemaining = getTimeRemaining(promotion.endDate)
            
            return (
              <div 
                key={promotion.id}
                className="bg-white text-black p-6 rounded-lg relative overflow-hidden"
              >
                {/* Badge de réduction */}
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {promotion.discountType === 'percentage' 
                    ? `-${promotion.discountValue}%` 
                    : `-${promotion.discountValue.toLocaleString()} CFA`
                  }
                </div>
                
                {/* Compteur de temps */}
                {timeRemaining && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">
                    ⏰ {timeRemaining}
                  </div>
                )}
                
                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-2">
                    {promotion.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {promotion.description}
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      <strong>Période :</strong> Du {formatDate(promotion.startDate)} au {formatDate(promotion.endDate)}
                    </p>
                    
                    {promotion.minOrderAmount && (
                      <p className="text-gray-700">
                        <strong>Minimum :</strong> {promotion.minOrderAmount.toLocaleString()} CFA
                      </p>
                    )}
                    
                    {promotion.usageLimit && (
                      <p className="text-gray-700">
                        <strong>Utilisations :</strong> {promotion.currentUsage}/{promotion.usageLimit}
                      </p>
                    )}
                  </div>
                  
                  <div className="mt-6">
                    <Link 
                      href="/catalogue"
                      className="block w-full bg-black text-white text-center py-3 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                    >
                      En profiter
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {activePromotions.length > 3 && (
          <div className="text-center mt-8">
            <Link 
              href="/promotions"
              className="inline-block bg-white text-black px-8 py-3 font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              Voir toutes les promotions
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default PromotionsDisplay 