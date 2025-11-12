'use client'

import React from 'react'
import Link from 'next/link'
import { useAdmin } from '@/contexts/AdminContext'

export default function AdminDashboard() {
  const { state, getStatistics, getLowStockProducts, getRecentOrders, getTopSellingProducts } = useAdmin()
  
  // Vérifier si l'utilisateur est connecté
  React.useEffect(() => {
    const adminToken = localStorage.getItem('adminToken')
    if (!adminToken || adminToken !== 'admin-authenticated') {
      window.location.href = '/admin/login'
    }
  }, [])

  const stats = getStatistics()
  const lowStockProducts = getLowStockProducts()
  const recentOrders = getRecentOrders(5)
  const topProducts = getTopSellingProducts(5)

  const dashboardStats = [
    { title: 'Ventes totales', value: `${stats.totalSales.toLocaleString()} CFA`, change: '+12%', icon: '📈', color: '#10b981' },
    { title: 'Commandes en attente', value: stats.pendingOrders.toString(), change: '+2', icon: '🛒', color: '#3b82f6' },
    { title: 'Produits en stock', value: stats.totalProducts.toString(), change: '-5', icon: '📦', color: '#f59e0b' },
    { title: 'Clients actifs', value: stats.totalCustomers.toString(), change: '+23', icon: '👥', color: '#8b5cf6' }
  ]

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
          Tableau de bord
        </h1>
        <p style={{ color: '#6b7280' }}>
          Aperçu de votre boutique en ligne
        </p>
      </div>

      {/* Statistiques */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {dashboardStats.map((stat, index) => (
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
                  fontWeight: '500',
                  color: '#6b7280',
                  margin: 0
                }}>
                  {stat.title}
                </p>
                <p style={{
                  fontSize: '1.5rem',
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
                color: stat.color
              }}>
                {stat.change}
              </span>
              <span style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                marginLeft: '0.25rem'
              }}>
                vs hier
              </span>
            </div>
          </div>
        ))}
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          <Link href="/admin/produits/ajouter" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            transition: 'all 0.2s'
          }}>
            <span style={{ marginRight: '0.75rem', fontSize: '1.25rem' }}>📦</span>
            <div>
              <p style={{
                fontWeight: '500',
                color: '#111827',
                margin: '0 0 0.25rem 0'
              }}>
                Ajouter un produit
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Créer un nouveau produit
              </p>
            </div>
          </Link>

          <Link href="/admin/commandes" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            transition: 'all 0.2s'
          }}>
            <span style={{ marginRight: '0.75rem', fontSize: '1.25rem' }}>🛒</span>
            <div>
              <p style={{
                fontWeight: '500',
                color: '#111827',
                margin: '0 0 0.25rem 0'
              }}>
                Gérer les commandes
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Voir et traiter les commandes
              </p>
            </div>
          </Link>

          <Link href="/admin/livraisons" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            transition: 'all 0.2s'
          }}>
            <span style={{ marginRight: '0.75rem', fontSize: '1.25rem' }}>🚚</span>
            <div>
              <p style={{
                fontWeight: '500',
                color: '#111827',
                margin: '0 0 0.25rem 0'
              }}>
                Suivre les livraisons
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Gérer les expéditions
              </p>
            </div>
          </Link>

          <Link href="/admin/clients" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            transition: 'all 0.2s'
          }}>
            <span style={{ marginRight: '0.75rem', fontSize: '1.25rem' }}>👥</span>
            <div>
              <p style={{
                fontWeight: '500',
                color: '#111827',
                margin: '0 0 0.25rem 0'
              }}>
                Gérer les clients
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Voir la base clients
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Produits en rupture de stock */}
      {lowStockProducts.length > 0 && (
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
            ⚠️ Produits en rupture de stock
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1rem'
          }}>
            {lowStockProducts.slice(0, 4).map((product) => (
              <div key={product.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: '#fef3c7',
                borderRadius: '6px'
              }}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{
                    width: '48px',
                    height: '48px',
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
                    color: '#ef4444',
                    margin: 0
                  }}>
                    Stock: {product.stock} unités
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Commandes récentes */}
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
          📦 Commandes récentes
        </h2>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {recentOrders.map((order) => (
            <div key={order.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem',
              backgroundColor: '#f9fafb',
              borderRadius: '6px'
            }}>
              <div>
                <p style={{
                  fontWeight: '500',
                  color: '#111827',
                  margin: '0 0 0.25rem 0'
                }}>
                  {order.id} - {order.customerName}
                </p>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  margin: 0
                }}>
                  {order.date} • {order.items.length} article(s)
                </p>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{
                  fontWeight: '500',
                  color: '#111827'
                }}>
                  {order.total.toLocaleString()} CFA
                </span>
                <span style={{
                  backgroundColor: order.status === 'En attente' ? '#fef3c7' : 
                                   order.status === 'En cours' ? '#dbeafe' : '#d1fae5',
                  color: order.status === 'En attente' ? '#92400e' : 
                         order.status === 'En cours' ? '#1e40af' : '#065f46',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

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
          🏆 Produits les plus vendus
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          {topProducts.map((product, index) => (
            <div key={product.id} style={{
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
              </div>
              <img
                src={product.images[0]}
                alt={product.name}
                style={{
                  width: '48px',
                  height: '48px',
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
          ))}
        </div>
      </div>

      {/* Message de succès */}
      <div style={{
        backgroundColor: '#d1fae5',
        border: '1px solid #10b981',
        borderRadius: '8px',
        padding: '1.5rem',
        textAlign: 'center'
      }}>
        <h3 style={{
          fontSize: '1.125rem',
          fontWeight: 'bold',
          color: '#065f46',
          margin: '0 0 0.5rem 0'
        }}>
          🎉 Interface d'administration opérationnelle !
        </h3>
        <p style={{
          color: '#065f46',
          margin: 0
        }}>
          Toutes les fonctionnalités admin sont maintenant disponibles avec gestion d'état complète.
        </p>
      </div>
    </div>
  )
} 