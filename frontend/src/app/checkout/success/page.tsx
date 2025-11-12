'use client'

import React from 'react'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto" />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Commande confirmée !</h1>
          
          <p className="text-xl text-gray-600 mb-8">
            Merci pour votre commande. Nous avons bien reçu votre demande et vous contacterons bientôt pour finaliser le paiement.
          </p>

          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">Prochaines étapes</h2>
            <ul className="text-left space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold mr-2">1.</span>
                <span>Vous recevrez un email de confirmation avec les détails de votre commande</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">2.</span>
                <span>Notre équipe vous contactera pour confirmer le paiement</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">3.</span>
                <span>Une fois le paiement confirmé, votre commande sera préparée et expédiée</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/catalogue"
              className="bg-black text-white px-8 py-3 rounded-md font-semibold uppercase tracking-wide hover:bg-gray-800 transition-colors"
            >
              CONTINUER LES ACHATS
            </Link>
            <Link
              href="/compte"
              className="bg-white text-black border-2 border-black px-8 py-3 rounded-md font-semibold uppercase tracking-wide hover:bg-gray-50 transition-colors"
            >
              VOIR MON COMPTE
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

