'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Volleyball, Music, BookOpen, Users } from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home', icon: null },
    { href: '/informacoes', label: 'Informações', icon: BookOpen },
    { href: '/treinamento', label: 'Treinamento', icon: Volleyball },
    { href: '/regras', label: 'Regras', icon: BookOpen },
    { href: '/videos', label: 'Vídeos', icon: null },
    { href: '/times', label: 'Divisão de Times', icon: Users },
    { href: '/institucional', label: 'Institucional', icon: null },
  ]

  const quickAccessItems = [
    { href: 'https://open.spotify.com/playlist/37i9dQZF1DX8S0uQvJ4gaa', label: 'Spotify', icon: Music, external: true },
    { href: '/ingles', label: 'Aprender Inglês', icon: BookOpen, external: false },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Volleyball className="h-8 w-8 text-volleyball-600" />
              <span className="text-xl font-bold gradient-text">Voleibol Pro</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-1 text-gray-700 hover:text-volleyball-600 transition-colors duration-200"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Quick Access */}
          <div className="hidden md:flex items-center space-x-4">
            {quickAccessItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : "_self"}
                  rel={item.external ? "noopener noreferrer" : ""}
                  className="flex items-center space-x-1 bg-volleyball-600 text-white px-3 py-2 rounded-lg hover:bg-volleyball-700 transition-colors duration-200"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-volleyball-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-700 hover:text-volleyball-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.label}</span>
                </Link>
              )
            })}
            
            {/* Mobile Quick Access */}
            <div className="border-t pt-2 mt-2">
              {quickAccessItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : "_self"}
                    rel={item.external ? "noopener noreferrer" : ""}
                    className="flex items-center space-x-2 bg-volleyball-600 text-white hover:bg-volleyball-700 px-3 py-2 rounded-md transition-colors duration-200 mx-3 mb-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
