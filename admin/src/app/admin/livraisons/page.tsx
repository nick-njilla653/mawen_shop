'use client'

import React, { useState } from 'react'
import { useAdmin } from '@/contexts/AdminContext'

export default function AdminDeliveriesPage() {
  const { state, updateDeliveryStatus } = useAdmin()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedCourier, setSelectedCourier] = useState('all')

  // Filtrer les livraisons
  const filteredDeliveries = state.deliveries.filter(delivery => {
    const matchesSearch = delivery.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || delivery.status === selectedStatus
    const matchesCourier = selectedCourier === 'all' || delivery.courier === selectedCourier
    
    return matchesSearch && matchesStatus && matchesCourier
  })

  const handleStatusChange = (deliveryId: string, newStatus: 'En attente' | 'En cours' | 'Livré' | 'Problème') => {
    updateDeliveryStatus(deliveryId, newStatus)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En attente':
        return { bg: '#fef3c7', text: '#92400e' }
      case 'En cours':
        return { bg: '#dbeafe', text: '#1e40af' }
      case 'Livré':
        return { bg: '#d1fae5', text: '#065f46' }
      case 'Problème':
        return { bg: '#fee2e2', text: '#dc2626' }
      default:
        return { bg: '#f3f4f6', text: '#374151' }
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'En attente':
        return '⏳'
      case 'En cours':
        return '🚚'
      case 'Livré':
        return '✅'
      case 'Problème':
        return '⚠️'
      default:
        return '📦'
    }
  }

  const couriers = Array.from(new Set(state.deliveries.map(d => d.courier)))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* En-tête */}
      <div>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: '0.5rem'
        }}>
          Gestion des livraisons
        </h1>
        <p style={{ color: '#6b7280' }}>
          Suivez et gérez toutes les livraisons de vos commandes
        </p>
      </div>

      {/* Statistiques */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Total livraisons</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', margin: '0.5rem 0' }}>
            {state.deliveries.length}
          </p>
        </div>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>En cours</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6', margin: '0.5rem 0' }}>
            {state.deliveries.filter(d => d.status === 'En cours').length}
          </p>
        </div>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Livrées</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981', margin: '0.5rem 0' }}>
            {state.deliveries.filter(d => d.status === 'Livré').length}
          </p>
        </div>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>Problèmes</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444', margin: '0.5rem 0' }}>
            {state.deliveries.filter(d => d.status === 'Problème').length}
          </p>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        padding: '1.5rem'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          <div>
            <input
              type="text"
              placeholder="Rechercher une livraison..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '1rem',
              backgroundColor: 'white'
            }}
          >
            <option value="all">Tous les statuts</option>
            <option value="En attente">En attente</option>
            <option value="En cours">En cours</option>
            <option value="Livré">Livré</option>
            <option value="Problème">Problème</option>
          </select>

          <select
            value={selectedCourier}
            onChange={(e) => setSelectedCourier(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '1rem',
              backgroundColor: 'white'
            }}
          >
            <option value="all">Tous les transporteurs</option>
            {couriers.map(courier => (
              <option key={courier} value={courier}>
                {courier}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Liste des livraisons */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#111827',
            margin: 0
          }}>
            Liste des livraisons ({filteredDeliveries.length})
          </h2>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb' }}>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Livraison
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Client
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Adresse
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Transporteur
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Statut
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Date estimée
                </th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  color: '#374151',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredDeliveries.map((delivery) => {
                const statusColors = getStatusColor(delivery.status)
                return (
                  <tr key={delivery.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '1rem' }}>
                      <div>
                        <p style={{
                          fontWeight: '500',
                          color: '#111827',
                          margin: '0 0 0.25rem 0'
                        }}>
                          {delivery.id}
                        </p>
                        <p style={{
                          fontSize: '0.875rem',
                          color: '#6b7280',
                          margin: '0 0 0.25rem 0'
                        }}>
                          Commande: {delivery.orderId}
                        </p>
                        <p style={{
                          fontSize: '0.875rem',
                          color: '#6b7280',
                          margin: 0
                        }}>
                          Suivi: {delivery.trackingNumber}
                        </p>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div>
                        <p style={{
                          fontWeight: '500',
                          color: '#111827',
                          margin: '0 0 0.25rem 0'
                        }}>
                          {delivery.customerName}
                        </p>
                        <p style={{
                          fontSize: '0.875rem',
                          color: '#6b7280',
                          margin: 0
                        }}>
                          {delivery.customerPhone}
                        </p>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#111827',
                        margin: 0
                      }}>
                        {delivery.address}
                      </p>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div>
                        <p style={{
                          fontWeight: '500',
                          color: '#111827',
                          margin: '0 0 0.25rem 0'
                        }}>
                          {delivery.courier}
                        </p>
                        <p style={{
                          fontSize: '0.875rem',
                          color: '#6b7280',
                          margin: 0
                        }}>
                          {delivery.courierPhone}
                        </p>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <span style={{ fontSize: '1rem' }}>
                          {getStatusIcon(delivery.status)}
                        </span>
                        <span style={{
                          backgroundColor: statusColors.bg,
                          color: statusColors.text,
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: '500'
                        }}>
                          {delivery.status}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div>
                        <p style={{
                          fontSize: '0.875rem',
                          color: '#111827',
                          margin: '0 0 0.25rem 0'
                        }}>
                          Estimée: {delivery.estimatedDelivery}
                        </p>
                        {delivery.actualDelivery && (
                          <p style={{
                            fontSize: '0.875rem',
                            color: '#10b981',
                            margin: 0
                          }}>
                            Livrée: {delivery.actualDelivery}
                          </p>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <select
                          value={delivery.status}
                          onChange={(e) => handleStatusChange(delivery.id, e.target.value as any)}
                          style={{
                            padding: '0.5rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '0.875rem',
                            backgroundColor: 'white'
                          }}
                        >
                          <option value="En attente">En attente</option>
                          <option value="En cours">En cours</option>
                          <option value="Livré">Livré</option>
                          <option value="Problème">Problème</option>
                        </select>
                        <button style={{
                          backgroundColor: '#3b82f6',
                          color: 'white',
                          padding: '0.5rem',
                          borderRadius: '6px',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.875rem'
                        }}>
                          👁️ Voir détails
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
} 