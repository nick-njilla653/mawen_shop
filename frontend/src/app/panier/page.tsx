'use client'

import React from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { state, updateQuantity, removeItem } = useCart()

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity)
    }
  }

  const handleRemoveItem = (id: string) => {
    removeItem(id)
  }

  const shippingCost = state.total > 25000 ? 0 : 2000
  const totalWithShipping = state.total + shippingCost

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-primary-gray-50 py-8">
        <div className="container-custom">
          <div className="text-center py-16">
            <h1 className="text-heading text-3xl mb-4">Votre panier est vide</h1>
            <p className="text-body text-primary-gray-600 mb-8">
              Découvrez nos produits et commencez vos achats !
            </p>
            <Link href="/catalogue" className="btn-primary">
              CONTINUER LES ACHATS
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary-gray-50 py-8">
      <div className="container-custom">
        {/* En-tête */}
        <div className="mb-8">
          <Link href="/catalogue" className="inline-flex items-center gap-2 text-primary-gray-600 hover:text-primary-black mb-4">
            <ArrowLeft className="h-4 w-4" />
            Continuer les achats
          </Link>
          <h1 className="text-heading text-4xl">VOTRE PANIER</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des articles */}
          <div className="lg:col-span-2">
            <div className="bg-primary-white rounded-lg shadow-md p-6">
              <h2 className="text-heading text-xl mb-6">ARTICLES ({state.itemCount})</h2>
              
              <div className="space-y-6">
                {state.items.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 border-b border-primary-gray-200 pb-6 last:border-b-0">
                    {/* Image */}
                    <div className="w-24 h-24 bg-primary-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Détails */}
                    <div className="flex-1">
                      <h3 className="text-body font-medium text-primary-black mb-2">
                        {item.name}
                      </h3>
                      {item.size && (
                        <p className="text-sm text-primary-gray-600 mb-2">
                          Taille: {item.size}
                        </p>
                      )}
                      <p className="text-lg font-bold text-primary-black">
                        {item.price.toLocaleString('fr-FR')} CFA
                      </p>
                    </div>

                    {/* Quantité */}
                    <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-8 h-8 border border-primary-gray-300 rounded-md flex items-center justify-center hover:bg-primary-gray-50"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-8 h-8 border border-primary-gray-300 rounded-md flex items-center justify-center hover:bg-primary-gray-50"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Supprimer */}
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-primary-gray-500 hover:text-red-500 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Résumé de commande */}
          <div className="lg:col-span-1">
            <div className="bg-primary-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-heading text-xl mb-6">RÉSUMÉ DE COMMANDE</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-body text-primary-gray-600">Sous-total</span>
                  <span className="text-body font-medium">{state.total.toLocaleString('fr-FR')} CFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body text-primary-gray-600">Livraison</span>
                  <span className="text-body font-medium">
                    {shippingCost === 0 ? 'Gratuit' : `${shippingCost.toLocaleString('fr-FR')} CFA`}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <div className="text-sm text-primary-gray-500">
                    Livraison gratuite à partir de 25 000 CFA
                  </div>
                )}
                <div className="border-t border-primary-gray-200 pt-4">
                  <div className="flex justify-between">
                    <span className="text-heading text-lg font-bold">Total</span>
                    <span className="text-heading text-lg font-bold">{totalWithShipping.toLocaleString('fr-FR')} CFA</span>
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="space-y-4">
                <Link href="/checkout" className="w-full btn-primary py-4 text-lg block text-center">
                  PROCÉDER AU PAIEMENT
                </Link>
                
                <div className="text-center">
                  <p className="text-sm text-primary-gray-600 mb-2">
                    Connectez-vous pour accélérer le paiement
                  </p>
                  <Link href="/compte" className="text-sm text-primary-black hover:underline">
                    Se connecter / Créer un compte
                  </Link>
                </div>
              </div>

              {/* Moyens de paiement */}
              <div className="mt-6 pt-6 border-t border-primary-gray-200">
                <h3 className="text-body font-semibold mb-3">MOYENS DE PAIEMENT</h3>
                <div className="flex flex-wrap gap-2">
                  <div className="bg-primary-gray-100 text-primary-black px-3 py-1 rounded text-sm">
                    Wave
                  </div>
                  <div className="bg-primary-gray-100 text-primary-black px-3 py-1 rounded text-sm">
                    Orange Money
                  </div>
                  <div className="bg-primary-gray-100 text-primary-black px-3 py-1 rounded text-sm">
                    MTN MoMo
                  </div>
                  <div className="bg-primary-gray-100 text-primary-black px-3 py-1 rounded text-sm">
                    Carte Bancaire
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 