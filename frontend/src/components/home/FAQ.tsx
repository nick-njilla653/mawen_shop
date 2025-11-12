'use client'

import React, { useState } from 'react'

const faqData = [
  {
    question: '⏱️ Combien de temps dure la livraison ?',
    answer: 'La livraison standard prend 2-3 jours ouvrés en Côte d\'Ivoire. La livraison express est disponible pour 24h.'
  },
  {
    question: '♻️ Comment retourner un article ?',
    answer: 'Vous pouvez retourner un article dans les 14 jours suivant la réception. Contactez notre service client pour initier le retour.'
  },
  {
    question: '❌ Que faire si je reçois un article défectueux ?',
    answer: 'Si vous recevez un article défectueux, prenez des photos et contactez-nous immédiatement. Nous vous proposerons un remplacement ou un remboursement.'
  },
  {
    question: '💳 Quels moyens de paiement acceptez-vous ?',
    answer: 'Nous acceptons Wave, Orange Money, MTN MoMo, les cartes bancaires et le paiement à la livraison à Abidjan.'
  },
  {
    question: '🚚 La livraison est-elle gratuite ?',
    answer: 'Oui, la livraison est gratuite pour toutes les commandes en Côte d\'Ivoire à partir de 25 000 CFA.'
  }
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex items-center justify-between"
            >
              <span className="font-medium text-black">
                {item.question}
              </span>
              {openIndex === index ? (
                <span className="text-gray-500 text-xl">−</span>
              ) : (
                <span className="text-gray-500 text-xl">+</span>
              )}
            </button>
            
            {openIndex === index && (
              <div className="px-6 pb-4 bg-gray-50">
                <p className="text-gray-700">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FAQ 