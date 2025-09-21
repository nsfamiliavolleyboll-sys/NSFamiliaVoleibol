'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Play, ArrowRight, Volleyball, Users, BookOpen, Music, Star, TrendingUp, Award } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const [currentBanner, setCurrentBanner] = useState(0)

  const banners = [
    {
      id: 1,
      title: "Técnicas Avançadas de Saque",
      description: "Aprenda os segredos dos melhores saques do mundo",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop",
      cta: "Ver Vídeo",
      href: "/videos"
    },
    {
      id: 2,
      title: "Divisão Inteligente de Times",
      description: "Use nosso app para criar times equilibrados automaticamente",
      image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=400&fit=crop",
      cta: "Experimentar",
      href: "/times"
    },
    {
      id: 3,
      title: "Aprenda Inglês com Vôlei",
      description: "Melhore seu vocabulário enquanto pratica o esporte",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop",
      cta: "Começar",
      href: "/ingles"
    }
  ]

  const highlights = [
    {
      id: 1,
      title: "Regras Básicas",
      description: "Aprenda as regras fundamentais do voleibol",
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/regras"
    },
    {
      id: 2,
      title: "Treinos Personalizados",
      description: "Rotinas adaptadas ao seu nível",
      icon: Volleyball,
      color: "bg-green-500",
      href: "/treinamento"
    },
    {
      id: 3,
      title: "Vídeos Tutoriais",
      description: "Biblioteca completa de técnicas",
      icon: Play,
      color: "bg-purple-500",
      href: "/videos"
    },
    {
      id: 4,
      title: "Comunidade",
      description: "Conecte-se com outros jogadores",
      icon: Users,
      color: "bg-orange-500",
      href: "/comunidade"
    }
  ]

  const stats = [
    { label: "Jogadores Ativos", value: "2.5K+", icon: Users },
    { label: "Vídeos Tutoriais", value: "150+", icon: Play },
    { label: "Times Criados", value: "500+", icon: Volleyball },
    { label: "Avaliação Média", value: "4.9/5", icon: Star }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-screen overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${banners[currentBanner].image})` }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex items-center h-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBanner}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-shadow">
                    {banners[currentBanner].title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-8 text-shadow">
                    {banners[currentBanner].description}
                  </p>
                  <Link
                    href={banners[currentBanner].href}
                    className="inline-flex items-center space-x-2 bg-volleyball-600 hover:bg-volleyball-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    <span>{banners[currentBanner].cta}</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Banner Navigation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentBanner ? 'bg-white' : 'bg-white bg-opacity-50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Acesso Rápido
            </h2>
            <p className="text-lg text-gray-600">
              Tudo que você precisa para evoluir no voleibol
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group card-hover bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 volleyball-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Nossa Comunidade
            </h2>
            <p className="text-xl text-blue-100">
              Milhares de jogadores já fazem parte da nossa plataforma
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-blue-100">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Spotify Integration */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-1/2 mb-8 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Playlist Motivacional
                </h2>
                <p className="text-green-100 text-lg mb-6">
                  Ouça as melhores músicas para treinar e jogar voleibol. 
                  Playlist especialmente selecionada para te motivar durante os jogos.
                </p>
                <Link
                  href="https://open.spotify.com/playlist/37i9dQZF1DX8S0uQvJ4gaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  <Music className="h-5 w-5" />
                  <span>Abrir no Spotify</span>
                </Link>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="bg-white bg-opacity-10 rounded-2xl p-6 backdrop-blur-sm">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center">
                      <Music className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Voleibol Training</h3>
                      <p className="text-green-100 text-sm">50+ músicas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* English Learning CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Aprenda Inglês com Vôlei
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Combine sua paixão pelo voleibol com o aprendizado do inglês. 
            Aprenda termos técnicos, regras e expressões comuns no esporte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ingles"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
            >
              <BookOpen className="h-5 w-5" />
              <span>Começar Aprendizado</span>
            </Link>
            <Link
              href="/ingles/demo"
              className="inline-flex items-center space-x-2 border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
            >
              <Play className="h-5 w-5" />
              <span>Ver Demo</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
