'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AdminAuthGuard from '@/components/admin/AdminAuthGuard'
import { AdminProvider } from '@/contexts/AdminContext'

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  // Si c'est la page de connexion, ne pas appliquer le layout admin
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  const menuItems = [
    {
      name: 'Tableau de bord',
      href: '/admin',
      icon: '📊'
    },
    {
      name: 'Produits',
      href: '/admin/produits',
      icon: '📦'
    },
    {
      name: 'Commandes',
      href: '/admin/commandes',
      icon: '🛒'
    },
    {
      name: 'Livraisons',
      href: '/admin/livraisons',
      icon: '🚚'
    },
    {
      name: 'Clients',
      href: '/admin/clients',
      icon: '👥'
    },
    {
      name: 'Promotions',
      href: '/admin/promotions',
      icon: '🎉'
    },
    {
      name: 'Statistiques',
      href: '/admin/statistiques',
      icon: '📈'
    },
    {
      name: 'Paramètres',
      href: '/admin/parametres',
      icon: '⚙️'
    }
  ]

  return (
    <AdminAuthGuard>
      <AdminProvider>
        <div className="min-h-screen bg-gray-50">
        {/* Sidebar mobile overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`fixed top-0 left-0 bottom-0 w-64 bg-black transform transition-transform duration-300 ease-in-out z-50 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700">
            <h1 className="text-xl font-bold text-white">
              BS BOUTIQUE
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="bg-transparent border-none text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <nav className="mt-6 px-4">
            <ul className="list-none p-0 m-0">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                
                return (
                  <li key={item.href} className="mb-2">
                    <Link
                      href={item.href}
                      className={`flex items-center px-4 py-3 rounded-lg text-decoration-none transition-all duration-200 ${
                        isActive 
                          ? 'bg-white text-black' 
                          : 'bg-transparent text-gray-300 hover:text-white'
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="mr-3 text-xl">
                        {item.icon}
                      </span>
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Logout */}
          <div className="absolute bottom-6 left-4 right-4">
            <button
              onClick={() => {
                localStorage.removeItem('adminToken')
                window.location.href = '/admin/login'
              }}
              className="w-full flex items-center px-4 py-3 rounded-lg text-gray-300 hover:text-white transition-colors"
            >
              <span className="mr-3 text-xl">🚪</span>
              Déconnexion
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className={`${sidebarOpen ? 'ml-64' : 'ml-0'} transition-margin duration-300`}>
          {/* Top bar */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-600 hover:text-gray-900"
              >
                ☰
              </button>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">Administrateur</span>
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  👤
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="p-6">
            {children}
          </main>
        </div>
        </div>
      </AdminProvider>
    </AdminAuthGuard>
  )
}

export default AdminLayout 