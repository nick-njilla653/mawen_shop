'use client'

import React, { useState } from 'react'
import { useAdmin } from '@/contexts/AdminContext'

export default function AdminSettingsPage() {
  // Vérifier si l'utilisateur est connecté
  React.useEffect(() => {
    const adminToken = localStorage.getItem('adminToken')
    if (!adminToken || adminToken !== 'admin-authenticated') {
      window.location.href = '/admin/login'
    }
  }, [])

  const { state, updateSettings } = useAdmin()
  const [settings, setSettings] = useState(state.settings)
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
    setHasChanges(true)
  }

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      updateSettings(settings)
      setHasChanges(false)
      alert('Paramètres sauvegardés avec succès !')
    } catch (error) {
      alert('Erreur lors de la sauvegarde des paramètres')
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    setSettings(state.settings)
    setHasChanges(false)
  }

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
          Paramètres
        </h1>
        <p style={{ color: '#6b7280' }}>
          Configurez votre boutique et vos préférences
        </p>
      </div>

      {/* Informations générales */}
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
          margin: '0 0 1.5rem 0'
        }}>
          Informations générales
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Nom du site
            </label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => handleSettingChange('siteName', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Description du site
            </label>
            <input
              type="text"
              value={settings.siteDescription}
              onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Email de contact
            </label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Téléphone de contact
            </label>
            <input
              type="text"
              value={settings.contactPhone}
              onChange={(e) => handleSettingChange('contactPhone', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Adresse
            </label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => handleSettingChange('address', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Devise
            </label>
            <select
              value={settings.currency}
              onChange={(e) => handleSettingChange('currency', e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem',
                backgroundColor: 'white'
              }}
            >
              <option value="CFA">CFA (Franc CFA)</option>
              <option value="EUR">EUR (Euro)</option>
              <option value="USD">USD (Dollar US)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Configuration e-commerce */}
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
          margin: '0 0 1.5rem 0'
        }}>
          Configuration e-commerce
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Seuil de livraison gratuite (CFA)
            </label>
            <input
              type="number"
              value={settings.freeShippingThreshold}
              onChange={(e) => handleSettingChange('freeShippingThreshold', parseInt(e.target.value))}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Mode maintenance
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }}
              />
              <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                Activer le mode maintenance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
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
          margin: '0 0 1.5rem 0'
        }}>
          Notifications
        </h2>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{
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
                Nouvelles commandes
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Recevoir une notification pour chaque nouvelle commande
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.newOrders}
              onChange={(e) => handleNotificationChange('newOrders', e.target.checked)}
              style={{
                width: '1.25rem',
                height: '1.25rem'
              }}
            />
          </div>

          <div style={{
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
                Stock faible
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Être alerté quand un produit est en rupture de stock
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.lowStock}
              onChange={(e) => handleNotificationChange('lowStock', e.target.checked)}
              style={{
                width: '1.25rem',
                height: '1.25rem'
              }}
            />
          </div>

          <div style={{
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
                Messages clients
              </p>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                margin: 0
              }}>
                Recevoir les messages des clients via le formulaire de contact
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.customerMessages}
              onChange={(e) => handleNotificationChange('customerMessages', e.target.checked)}
              style={{
                width: '1.25rem',
                height: '1.25rem'
              }}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        padding: '1.5rem'
      }}>
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'flex-end',
          alignItems: 'center'
        }}>
          {hasChanges && (
            <span style={{
              fontSize: '0.875rem',
              color: '#f59e0b',
              marginRight: 'auto'
            }}>
              ⚠️ Modifications non sauvegardées
            </span>
          )}
          <button
            onClick={handleReset}
            style={{
              backgroundColor: '#6b7280',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Réinitialiser
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving || !hasChanges}
            style={{
              backgroundColor: hasChanges ? '#000000' : '#d1d5db',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              border: 'none',
              cursor: hasChanges && !isSaving ? 'pointer' : 'not-allowed',
              fontSize: '1rem',
              opacity: isSaving ? 0.6 : 1
            }}
          >
            {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
          </button>
        </div>
      </div>
    </div>
  )
} 