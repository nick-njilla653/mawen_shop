'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { state } = useCart()

  const categories = [
    { name: 'TOPS', href: '/catalogue?category=tops' },
    { name: 'ROBES', href: '/catalogue?category=robes' },
    { name: 'BIJOUX & ACCESSOIRES', href: '/catalogue?category=bijoux' },
    { name: 'SACS', href: '/catalogue?category=sacs' },
    { name: 'CHAUSSURES', href: '/catalogue?category=chaussures' },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/catalogue?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-black uppercase tracking-wider">BS BOUTIQUE</div>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-black hover:text-gray-600 font-medium uppercase tracking-wider">
              ACCUEIL
            </Link>
            <Link href="/catalogue" className="text-black hover:text-gray-600 font-medium uppercase tracking-wider">
              CATALOGUE
            </Link>
            <Link href="/promotions" className="text-black hover:text-gray-600 font-medium uppercase tracking-wider">
              PROMOTIONS
            </Link>
            <Link href="/contact" className="text-black hover:text-gray-600 font-medium uppercase tracking-wider">
              CONTACT
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Recherche..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
            </form>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/compte" className="text-black hover:text-gray-600">
              <span className="text-xl">👤</span>
            </Link>
            <Link href="/panier" className="text-black hover:text-gray-600 relative">
              <span className="text-xl">🛍️</span>
              {state.itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {state.itemCount}
                </span>
              )}
            </Link>
            
            {/* Lien admin discret */}
            <Link 
              href="/admin/login" 
              className="text-xs text-gray-500 hover:text-black font-medium"
              title="Administration"
            >
              Admin
            </Link>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-black hover:text-gray-600"
            >
              <span className="text-xl">{isMenuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-2">
              <Link 
                href="/" 
                className="block py-2 text-black hover:text-gray-600 font-medium uppercase tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                ACCUEIL
              </Link>
              <Link 
                href="/catalogue" 
                className="block py-2 text-black hover:text-gray-600 font-medium uppercase tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                CATALOGUE
              </Link>
              <Link 
                href="/promotions" 
                className="block py-2 text-black hover:text-gray-600 font-medium uppercase tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                PROMOTIONS
              </Link>
              <Link 
                href="/contact" 
                className="block py-2 text-black hover:text-gray-600 font-medium uppercase tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                CONTACT
              </Link>
              
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="py-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Recherche..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                  <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar 