'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { useAdmin } from '@/contexts/AdminContext'
import { useCart } from '@/contexts/CartContext'
import { ChevronLeft, ChevronRight, Heart, Share2, Star } from 'lucide-react'
import Link from 'next/link'

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const { state } = useAdmin()
  const product = state.products.find(p => p.id === productId)
  const { addItem } = useCart()

  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Images pour la galerie
  const images = product?.images || []
  const sizes = product?.sizes || []

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-heading text-2xl mb-4">Produit non trouvé</h1>
          <Link href="/catalogue" className="btn-primary">
            Retour au catalogue
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Veuillez sélectionner une taille')
      return
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '',
      size: selectedSize,
      quantity: quantity,
      inStock: product.inStock,
    })

    alert('Produit ajouté au panier !')
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="min-h-screen bg-primary-gray-50 py-8">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-primary-gray-600 hover:text-primary-black">
                Accueil
              </Link>
            </li>
            <li className="text-primary-gray-400">/</li>
            <li>
              <Link href="/catalogue" className="text-primary-gray-600 hover:text-primary-black">
                Catalogue
              </Link>
            </li>
            <li className="text-primary-gray-400">/</li>
            <li className="text-primary-black">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galerie d'images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-primary-white rounded-lg overflow-hidden">
              <img
                src={images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-primary-black bg-opacity-50 text-primary-white p-2 rounded-full hover:bg-opacity-75 transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-primary-black bg-opacity-50 text-primary-white p-2 rounded-full hover:bg-opacity-75 transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Indicateur */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-primary-black bg-opacity-50 text-primary-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>

              {/* Badge de réduction */}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-primary-white px-3 py-1 rounded text-sm font-bold">
                  -{discount}%
                </div>
              )}
            </div>

            {/* Miniatures */}
            <div className="flex space-x-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    currentImageIndex === index ? 'border-primary-black' : 'border-primary-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Détails produit */}
          <div className="space-y-6">
            <div>
              <h1 className="text-heading text-3xl mb-2">{product.name}</h1>
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating!) ? 'text-yellow-400 fill-current' : 'text-primary-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-body text-primary-gray-600">
                    ({product.rating}/5)
                  </span>
                </div>
              )}
            </div>

            {/* Prix */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-primary-black">
                {product.price.toLocaleString('fr-FR')} CFA
              </span>
              {product.originalPrice && (
                <span className="text-xl text-primary-gray-500 line-through">
                  {product.originalPrice.toLocaleString('fr-FR')} CFA
                </span>
              )}
            </div>

            {/* État du stock */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-body">
                {product.inStock ? 'En stock' : 'Épuisé'}
              </span>
            </div>

            {/* Sélection de taille */}
            <div>
              <h3 className="text-body font-semibold mb-3">TAILLE</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md transition-all ${
                      selectedSize === size
                        ? 'border-primary-black bg-primary-black text-primary-white'
                        : 'border-primary-gray-300 hover:border-primary-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantité */}
            <div>
              <h3 className="text-body font-semibold mb-3">QUANTITÉ</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-primary-gray-300 rounded-md flex items-center justify-center hover:bg-primary-gray-50"
                >
                  -
                </button>
                <span className="w-16 text-center text-lg font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-primary-gray-300 rounded-md flex items-center justify-center hover:bg-primary-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || !selectedSize}
                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {product.inStock ? 'AJOUTER AU PANIER' : 'ÉPUISÉ'}
              </button>

              <div className="flex gap-4">
                <button className="flex-1 btn-secondary py-3">
                  <Heart className="h-5 w-5 inline mr-2" />
                  FAVORIS
                </button>
                <button className="flex-1 btn-secondary py-3">
                  <Share2 className="h-5 w-5 inline mr-2" />
                  PARTAGER
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-primary-gray-200 pt-6">
              <h3 className="text-heading text-xl mb-4">DESCRIPTION</h3>
              <p className="text-body text-primary-gray-700 leading-relaxed">
                {product.name} est un produit de qualité supérieure, conçu avec des matériaux durables 
                et un style moderne. Parfait pour toutes les occasions, ce produit allie confort et élégance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 