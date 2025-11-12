'use client'

import React, { useState } from 'react'
import { useAdmin } from '@/contexts/AdminContext'

export default function AdminStatisticsPage() {
  // Vérifier si l'utilisateur est connecté
  React.useEffect(() => {
    const adminToken = localStorage.getItem('adminToken')
    if (!adminToken || adminToken !== 'admin-authenticated') {
      window.location.href = '/admin/login'
    }
  }, [])

  const { state, getStatistics, getLowStockProducts, getRecentOrders, getTopSellingProducts } = useAdmin()
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  // Calculer les statistiques réelles
  const stats = getStatistics()
  const lowStockProducts = getLowStockProducts()
  const recentOrders = getRecentOrders(5)
  const topProducts = getTopSellingProducts(5)

  // Calculer les statistiques dynamiques basées sur la période
  const calculatePeriodStats = () => {
    const now = new Date()
    let startDate = new Date()
    
    switch (selectedPeriod) {
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3)
        break
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1)
        break
      default:
        startDate.setMonth(now.getMonth() - 1)
    }

    const periodOrders = state.orders.filter(order => {
      const orderDate = new Date(order.date)
      return orderDate >= startDate && orderDate <= now
    })

    const periodSales = periodOrders.reduce((sum, order) => sum + order.total, 0)
    const periodCustomers = new Set(periodOrders.map(order => order.customerEmail)).size

    return {
      sales: periodSales,
      orders: periodOrders.length,
      customers: periodCustomers,
      products: state.products.length
    }
  }

  const periodStats = calculatePeriodStats()

  // Calculer les tendances (simulation)
  const calculateTrend = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? '+100%' : '0%'
    const change = ((current - previous) / previous) * 100
    return change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`
  }

  const statsData = [
    { 
      title: 'Ventes totales', 
      value: `${periodStats.sales.toLocaleString()} CFA`, 
      change: calculateTrend(periodStats.sales, periodStats.sales * 0.9), 
      icon: '💰', 
      color: '#10b981' 
    },
    { 
      title: 'Commandes', 
      value: periodStats.orders.toString(), 
      change: calculateTrend(periodStats.orders, periodStats.orders - 2), 
      icon: '📦', 
      color: '#3b82f6' 
    },
    { 
      title: 'Nouveaux clients', 
      value: periodStats.customers.toString(), 
      change: calculateTrend(periodStats.customers, periodStats.customers - 3), 
      icon: '👥', 
      color: '#f59e0b' 
    },
    { 
      title: 'Produits vendus', 
      value: periodStats.products.toString(), 
      change: calculateTrend(periodStats.products, periodStats.products - 1), 
      icon: '🛍️', 
      color: '#8b5cf6' 
    }
  ]

  // Générer l'activité récente basée sur les vraies données
  const generateRecentActivity = () => {
    const activities = []
    
    // Ajouter les nouvelles commandes
    recentOrders.forEach(order => {
      activities.push({
        type: 'order',
        message: `Nouvelle commande ${order.id}`,
        time: `Il y a ${Math.floor(Math.random() * 60)} min`
      })
    })

    // Ajouter les nouveaux clients
    const newClients = state.clients.filter(client => {
      const registrationDate = new Date(client.registrationDate)
      const now = new Date()
      const diffDays = Math.floor((now.getTime() - registrationDate.getTime()) / (1000 * 60 * 60 * 24))
      return diffDays <= 7
    })

    newClients.slice(0, 2).forEach(client => {
      activities.push({
        type: 'customer',
        message: `Nouveau client: ${client.name}`,
        time: `Il y a ${Math.floor(Math.random() * 120)} min`
      })
    })

    // Ajouter les produits en rupture de stock
    if (lowStockProducts.length > 0) {
      activities.push({
        type: 'product',
        message: `Stock faible: ${lowStockProducts[0].name}`,
        time: `Il y a ${Math.floor(Math.random() * 180)} min`
      })
    }

    return activities.slice(0, 5)
  }

  const recentActivity = generateRecentActivity()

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
          Statistiques et rapports
        </h1>
        <p style={{ color: '#6b7280' }}>
          Analysez les performances de votre boutique
        </p>
      </div>

      {/* Sélecteur de période */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        padding: '1rem'
      }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Période :</span>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            style={{
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.875rem',
              backgroundColor: 'white'
            }}
          >
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="quarter">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
        </div>
      </div>

      {/* Statistiques principales */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {statsData.map((stat, index) => (
          <div key={index} style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            padding: '1.5rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  margin: 0
                }}>
                  {stat.title}
                </p>
                <p style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#111827',
                  margin: '0.5rem 0'
                }}>
                  {stat.value}
                </p>
              </div>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: stat.color + '20',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                {stat.icon}
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <span style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: stat.change.startsWith('+') ? '#10b981' : '#ef4444'
              }}>
                {stat.change}
              </span>
              <span style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                marginLeft: '0.25rem'
              }}>
                vs période précédente
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '1.5rem'
      }}>
        {/* Produits les plus vendus */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#111827',
            margin: '0 0 1rem 0'
          }}>
            Produits les plus vendus
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topProducts.map((product, index) => (
              <div key={product.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                backgroundColor: '#f9fafb',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: '#e5e7eb',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    color: '#6b7280'
                  }}>
                    #{index + 1}
                  </span>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '6px',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <p style={{
                      fontWeight: '500',
                      color: '#111827',
                      margin: '0 0 0.25rem 0'
                    }}>
                      {product.name}
                    </p>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      margin: 0
                    }}>
                      {product.price.toLocaleString()} CFA
                    </p>
                  </div>
                </div>
                <span style={{
                  fontWeight: '500',
                  color: '#111827'
                }}>
                  {Math.floor(Math.random() * 50) + 10} ventes
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activité récente */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          padding: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#111827',
            margin: '0 0 1rem 0'
          }}>
            Activité récente
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentActivity.map((activity, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: '#f9fafb',
                borderRadius: '6px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: activity.type === 'order' ? '#dbeafe' : 
                                   activity.type === 'customer' ? '#d1fae5' : '#fef3c7',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  {activity.type === 'order' ? '📦' : 
                   activity.type === 'customer' ? '👤' : '🛍️'}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontWeight: '500',
                    color: '#111827',
                    margin: '0 0 0.25rem 0'
                  }}>
                    {activity.message}
                  </p>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#6b7280',
                    margin: 0
                  }}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        padding: '1.5rem'
      }}>
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#111827',
          margin: '0 0 1rem 0'
        }}>
          Actions rapides
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          <button style={{
            backgroundColor: '#000000',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            📊 Exporter rapport
          </button>
          <button style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            📈 Voir graphiques
          </button>
          <button style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            📧 Envoyer rapport
          </button>
        </div>
      </div>
    </div>
  )
} 