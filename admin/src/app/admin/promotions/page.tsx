'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAdmin } from '@/contexts/AdminContext'

export default function AdminPromotionsPage() {
  const { state, addPromotion, updatePromotion, deletePromotion, getActivePromotions } = useAdmin()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingPromotion, setEditingPromotion] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const promotions = state.promotions
  const activePromotions = getActivePromotions()

  const filteredPromotions = promotions.filter(promotion => {
    const matchesSearch = promotion.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         promotion.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && promotion.isActive) ||
                         (filterStatus === 'inactive' && !promotion.isActive)
    return matchesSearch && matchesStatus
  })

  const handleAddPromotion = () => {
    setShowAddForm(true)
    setEditingPromotion(null)
  }

  const handleEditPromotion = (promotion: any) => {
    setEditingPromotion(promotion)
    setShowAddForm(false)
  }

  const handleDeletePromotion = (promotionId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette promotion ?')) {
      deletePromotion(promotionId)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const getStatusColor = (promotion: any) => {
    const now = new Date()
    const startDate = new Date(promotion.startDate)
    const endDate = new Date(promotion.endDate)
    
    if (!promotion.isActive) return 'bg-gray-100 text-gray-800'
    if (now < startDate) return 'bg-blue-100 text-blue-800'
    if (now > endDate) return 'bg-red-100 text-red-800'
    return 'bg-green-100 text-green-800'
  }

  const getStatusText = (promotion: any) => {
    const now = new Date()
    const startDate = new Date(promotion.startDate)
    const endDate = new Date(promotion.endDate)
    
    if (!promotion.isActive) return 'Inactive'
    if (now < startDate) return 'À venir'
    if (now > endDate) return 'Expirée'
    return 'Active'
  }

  return (
    <div className="p-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Gestion des Promotions
        </h1>
        <p className="text-gray-600">
          Gérez vos promotions, offres spéciales et codes de réduction
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-sm text-gray-600 mb-1">Total promotions</p>
          <p className="text-3xl font-bold">
            {promotions.length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-sm text-gray-600 mb-1">Promotions actives</p>
          <p className="text-3xl font-bold">
            {activePromotions.length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-sm text-gray-600 mb-1">Utilisations totales</p>
          <p className="text-3xl font-bold">
            {promotions.reduce((sum, p) => sum + p.currentUsage, 0)}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <button
          onClick={handleAddPromotion}
          className="bg-black text-white px-6 py-3 rounded font-bold hover:bg-gray-800 transition-colors"
        >
          + Nouvelle promotion
        </button>

        {/* Filtres */}
        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Rechercher une promotion..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded min-w-[200px]"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actives</option>
            <option value="inactive">Inactives</option>
          </select>
        </div>
      </div>

      {/* Formulaire d'ajout/modification */}
      {(showAddForm || editingPromotion) && (
        <div className="bg-white p-8 rounded-lg shadow mb-8">
          <h3 className="text-xl font-bold mb-4">
            {editingPromotion ? 'Modifier la promotion' : 'Ajouter une nouvelle promotion'}
          </h3>
          
          <PromotionForm
            promotion={editingPromotion}
            onSubmit={(data: any) => {
              if (editingPromotion) {
                updatePromotion({ ...editingPromotion, ...data })
                setEditingPromotion(null)
              } else {
                addPromotion(data)
                setShowAddForm(false)
              }
            }}
            onCancel={() => {
              setShowAddForm(false)
              setEditingPromotion(null)
            }}
          />
        </div>
      )}

      {/* Liste des promotions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold">
            Liste des promotions ({filteredPromotions.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-4 text-left border-b border-gray-200">
                  Promotion
                </th>
                <th className="p-4 text-left border-b border-gray-200">
                  Réduction
                </th>
                <th className="p-4 text-left border-b border-gray-200">
                  Période
                </th>
                <th className="p-4 text-left border-b border-gray-200">
                  Utilisations
                </th>
                <th className="p-4 text-left border-b border-gray-200">
                  Statut
                </th>
                <th className="p-4 text-left border-b border-gray-200">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPromotions.map((promotion) => (
                <tr key={promotion.id} className="border-b border-gray-100">
                  <td className="p-4">
                    <div>
                      <p className="font-bold mb-1">
                        {promotion.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {promotion.description}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-bold">
                      {promotion.discountType === 'percentage' ? `${promotion.discountValue}%` : `${promotion.discountValue.toLocaleString()} CFA`}
                    </span>
                    {promotion.minOrderAmount && (
                      <p className="text-xs text-gray-600 mt-1">
                        Min: {promotion.minOrderAmount.toLocaleString()} CFA
                      </p>
                    )}
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="text-sm mb-1">
                        Du {formatDate(promotion.startDate)}
                      </p>
                      <p className="text-sm">
                        Au {formatDate(promotion.endDate)}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-bold mb-1">
                        {promotion.currentUsage}
                      </p>
                      {promotion.usageLimit && (
                        <p className="text-xs text-gray-600">
                          / {promotion.usageLimit}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(promotion)}`}>
                      {getStatusText(promotion)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditPromotion(promotion)}
                        className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeletePromotion(promotion.id)}
                        className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Composant formulaire de promotion
const PromotionForm = ({ promotion, onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    name: promotion?.name || '',
    description: promotion?.description || '',
    discountType: promotion?.discountType || 'percentage',
    discountValue: promotion?.discountValue || 0,
    startDate: promotion?.startDate || '',
    endDate: promotion?.endDate || '',
    isActive: promotion?.isActive ?? true,
    minOrderAmount: promotion?.minOrderAmount || '',
    maxDiscount: promotion?.maxDiscount || '',
    usageLimit: promotion?.usageLimit || '',
    products: promotion?.products || [],
    categories: promotion?.categories || []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      minOrderAmount: formData.minOrderAmount ? Number(formData.minOrderAmount) : undefined,
      maxDiscount: formData.maxDiscount ? Number(formData.maxDiscount) : undefined,
      usageLimit: formData.usageLimit ? Number(formData.usageLimit) : undefined
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div>
        <label className="block mb-2 font-bold">
          Nom de la promotion *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded min-h-[80px] focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Type de réduction *
        </label>
        <select
          value={formData.discountType}
          onChange={(e) => setFormData({ ...formData, discountType: e.target.value as 'percentage' | 'fixed' })}
          required
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        >
          <option value="percentage">Pourcentage (%)</option>
          <option value="fixed">Montant fixe (CFA)</option>
        </select>
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Valeur de la réduction *
        </label>
        <input
          type="number"
          value={formData.discountValue}
          onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
          required
          min="0"
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Date de début *
        </label>
        <input
          type="date"
          value={formData.startDate}
          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Date de fin *
        </label>
        <input
          type="date"
          value={formData.endDate}
          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Montant minimum de commande (CFA)
        </label>
        <input
          type="number"
          value={formData.minOrderAmount}
          onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
          min="0"
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Réduction maximale (CFA)
        </label>
        <input
          type="number"
          value={formData.maxDiscount}
          onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
          min="0"
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div>
        <label className="block mb-2 font-bold">
          Limite d'utilisation
        </label>
        <input
          type="number"
          value={formData.usageLimit}
          onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
          min="0"
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
      </div>

      <div className="col-span-full">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
            className="rounded"
          />
          <span className="font-bold">Promotion active</span>
        </label>
      </div>

      <div className="col-span-full flex gap-4 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-gray-300 bg-white rounded hover:bg-gray-50 transition-colors"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-black text-white rounded font-bold hover:bg-gray-800 transition-colors"
        >
          {promotion ? 'Modifier' : 'Ajouter'}
        </button>
      </div>
    </form>
  )
} 