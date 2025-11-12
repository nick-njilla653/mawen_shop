'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      alert('Merci pour votre inscription à la newsletter !')
      setEmail('')
    }
  }

  return (
    <footer className="bg-primary-black text-primary-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Newsletter */}
          <div className="md:col-span-2">
            <h3 className="text-heading text-xl mb-4">NEWSLETTER</h3>
            <p className="text-body mb-4">
              Inscrivez-vous pour recevoir nos dernières offres et nouveautés !
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 border border-primary-gray-600 rounded-md bg-primary-gray-800 text-primary-white placeholder-primary-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-white"
                required
              />
              <button
                type="submit"
                className="btn-primary whitespace-nowrap"
              >
                S'INSCRIRE
              </button>
            </form>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-heading text-xl mb-4">LIENS RAPIDES</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/catalogue" className="text-body hover:text-primary-gray-300 transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/promotions" className="text-body hover:text-primary-gray-300 transition-colors">
                  Promotions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-body hover:text-primary-gray-300 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/compte" className="text-body hover:text-primary-gray-300 transition-colors">
                  Mon Compte
                </Link>
              </li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="text-heading text-xl mb-4">SUIVEZ-NOUS</h3>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-white hover:text-primary-gray-300 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-white hover:text-primary-gray-300 transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-white hover:text-primary-gray-300 transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="mailto:contact@bsboutiqueci.com"
                className="text-primary-white hover:text-primary-gray-300 transition-colors"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Moyens de paiement */}
        <div className="border-t border-primary-gray-700 mt-8 pt-8">
          <h4 className="text-heading text-lg mb-4">MOYENS DE PAIEMENT</h4>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="bg-primary-white text-primary-black px-3 py-1 rounded text-sm font-medium">
              Wave
            </div>
            <div className="bg-primary-white text-primary-black px-3 py-1 rounded text-sm font-medium">
              Orange Money
            </div>
            <div className="bg-primary-white text-primary-black px-3 py-1 rounded text-sm font-medium">
              MTN MoMo
            </div>
            <div className="bg-primary-white text-primary-black px-3 py-1 rounded text-sm font-medium">
              Carte Bancaire
            </div>
            <div className="bg-primary-white text-primary-black px-3 py-1 rounded text-sm font-medium">
              Paiement à la livraison
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-gray-700 mt-8 pt-8 text-center">
          <p className="text-body text-primary-gray-400">
            © 2024 BS Boutique CI. Tous droits réservés. Livraison gratuite en Côte d'Ivoire.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer 