'use client'

import React, { useState } from 'react'
import { User, Lock, Mail, Eye, EyeOff } from 'lucide-react'

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLogin) {
      alert('Connexion réussie !')
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert('Les mots de passe ne correspondent pas')
        return
      }
      alert('Compte créé avec succès !')
    }
    setFormData({ email: '', password: '', name: '', confirmPassword: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-primary-gray-50 py-8">
      <div className="container-custom">
        <div className="max-w-md mx-auto">
          {/* En-tête */}
          <div className="text-center mb-8">
            <h1 className="text-heading text-3xl mb-2">
              {isLogin ? 'CONNEXION' : 'CRÉER UN COMPTE'}
            </h1>
            <p className="text-body text-primary-gray-600">
              {isLogin 
                ? 'Connectez-vous à votre compte client' 
                : 'Créez votre compte pour une expérience personnalisée'
              }
            </p>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-700">
                💡 <strong>Note :</strong> Cette page est pour les clients. 
                Si vous êtes administrateur, utilisez le lien ci-dessous.
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-primary-white rounded-lg shadow-md p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-body font-medium text-primary-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-primary-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-black focus:border-transparent"
                      placeholder="Votre nom complet"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-body font-medium text-primary-gray-700 mb-2">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-primary-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-black focus:border-transparent"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-body font-medium text-primary-gray-700 mb-2">
                  Mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-12 py-3 border border-primary-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-black focus:border-transparent"
                    placeholder="Votre mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-gray-400 hover:text-primary-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-body font-medium text-primary-gray-700 mb-2">
                    Confirmer le mot de passe *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-primary-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-black focus:border-transparent"
                      placeholder="Confirmez votre mot de passe"
                    />
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="text-primary-black"
                    />
                    <span className="text-sm text-primary-gray-600">Se souvenir de moi</span>
                  </label>
                  <a href="#" className="text-sm text-primary-black hover:underline">
                    Mot de passe oublié ?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full btn-primary py-4 text-lg"
              >
                {isLogin ? 'SE CONNECTER' : 'CRÉER LE COMPTE'}
              </button>
            </form>

            {/* Séparateur */}
            <div className="my-6 flex items-center">
              <div className="flex-1 border-t border-primary-gray-300"></div>
              <span className="px-4 text-sm text-primary-gray-500">ou</span>
              <div className="flex-1 border-t border-primary-gray-300"></div>
            </div>

            {/* Bouton de connexion sociale */}
            <button className="w-full bg-primary-white border-2 border-primary-gray-300 text-primary-black py-3 rounded-md hover:bg-primary-gray-50 transition-colors">
              Continuer avec Google
            </button>

            {/* Lien pour changer de mode */}
            <div className="mt-6 text-center">
              <p className="text-body text-primary-gray-600">
                {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin)
                    setFormData({ email: '', password: '', name: '', confirmPassword: '' })
                  }}
                  className="ml-2 text-primary-black hover:underline font-medium"
                >
                  {isLogin ? 'Créer un compte' : 'Se connecter'}
                </button>
              </p>
            </div>
          </div>

          {/* Avantages du compte */}
          {!isLogin && (
            <div className="mt-8 bg-primary-white rounded-lg shadow-md p-6">
              <h3 className="text-heading text-lg mb-4">AVANTAGES DU COMPTE</h3>
              <ul className="space-y-2 text-sm text-primary-gray-600">
                <li>• Suivi de vos commandes en temps réel</li>
                <li>• Historique d'achats et favoris</li>
                <li>• Offres exclusives et promotions</li>
                <li>• Livraison gratuite à partir de 25 000 CFA</li>
                <li>• Service client prioritaire</li>
              </ul>
            </div>
          )}

          {/* Lien vers l'administration */}
          <div className="mt-6 text-center">
            <div className="border-t border-primary-gray-200 pt-6">
              <p className="text-sm text-primary-gray-500 mb-2">
                Vous êtes administrateur ?
              </p>
              <a
                href="/admin/login"
                className="inline-flex items-center text-sm text-primary-black hover:text-primary-gray-700 font-medium"
              >
                Accéder à l'interface d'administration →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 