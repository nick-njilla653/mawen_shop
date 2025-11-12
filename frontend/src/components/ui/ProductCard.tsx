'use client'

import React from 'react'
import Link from 'next/link'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image?: string
  images?: string[]
  inStock: boolean
  category: string
  rating?: number
}

interface ProductCardProps {
  product: Product
  showActions?: boolean
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showActions = true }) => {
  const { addItem } = useCart()

  // Utiliser image ou la première image du tableau images
  const productImage = product.image || (product.images && product.images[0]) || ''

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (product.inStock) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: productImage,
        quantity: 1,
        inStock: product.inStock,
      })
    }
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link href={`/produit/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={productImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badge de réduction */}
          {discount > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{discount}%
            </div>
          )}
          
          {/* Badge épuisé */}
          {!product.inStock && (
            <div className="absolute top-2 right-2 bg-gray-600 text-white text-xs font-bold px-2 py-1 rounded">
              ÉPUISÉ
            </div>
          )}
          
          {/* Actions */}
          {showActions && (
            <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Ajouter au panier"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
              <button
                className="bg-white text-black p-2 rounded-full hover:bg-gray-100 transition-colors"
                title="Ajouter aux favoris"
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Informations produit */}
        <div className="p-4">
          <h3 className="font-medium text-black mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-black">
                {product.price.toLocaleString()} CFA
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {product.originalPrice.toLocaleString()} CFA
                </span>
              )}
            </div>
            
            {product.rating && (
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★</span>
                <span className="text-sm text-gray-600">{product.rating}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard 