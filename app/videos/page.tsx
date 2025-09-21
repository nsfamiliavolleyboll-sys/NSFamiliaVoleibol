'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Search, Filter, Clock, Eye, ThumbsUp, MessageCircle, BookOpen, Volume2, Globe } from 'lucide-react'

export default function Videos() {
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showSubtitles, setShowSubtitles] = useState(false)

  const categories = [
    { id: 'todos', label: 'Todos', count: 150 },
    { id: 'tecnicas', label: 'Técnicas', count: 45 },
    { id: 'treinos', label: 'Treinos', count: 35 },
    { id: 'jogos', label: 'Jogos', count: 25 },
    { id: 'analises', label: 'Análises', count: 20 },
    { id: 'regras', label: 'Regras', count: 15 },
    { id: 'condicionamento', label: 'Condicionamento', count: 10 }
  ]

  const videoLibrary = [
    {
      id: 1,
      title: 'Fundamentos do Saque - Técnica Básica',
      description: 'Aprenda os fundamentos do saque no voleibol com explicações detalhadas e exercícios práticos.',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
      duration: '12:34',
      views: '15.2K',
      likes: '1.2K',
      category: 'tecnicas',
      level: 'Iniciante',
      instructor: 'Prof. Carlos Silva',
      tags: ['saque', 'fundamentos', 'iniciante'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 2,
      title: 'Rotina de Treino para Iniciantes',
      description: 'Sequência completa de exercícios para jogadores que estão começando no voleibol.',
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=225&fit=crop',
      duration: '25:18',
      views: '8.7K',
      likes: '856',
      category: 'treinos',
      level: 'Iniciante',
      instructor: 'Prof. Ana Costa',
      tags: ['treino', 'iniciante', 'exercícios'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 3,
      title: 'Análise: Brasil vs Itália - Ouro Olímpico',
      description: 'Análise detalhada da final olímpica entre Brasil e Itália, destacando as principais jogadas.',
      thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop',
      duration: '18:45',
      views: '32.1K',
      likes: '2.8K',
      category: 'analises',
      level: 'Avançado',
      instructor: 'Prof. Roberto Lima',
      tags: ['análise', 'olimpíadas', 'brasil'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 4,
      title: 'Bloqueio Duplo - Técnica Avançada',
      description: 'Domine a técnica do bloqueio duplo e melhore sua defesa na rede.',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
      duration: '14:22',
      views: '6.3K',
      likes: '743',
      category: 'tecnicas',
      level: 'Intermediário',
      instructor: 'Prof. Maria Santos',
      tags: ['bloqueio', 'defesa', 'avançado'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 5,
      title: 'Condicionamento Físico para Voleibol',
      description: 'Exercícios específicos para melhorar sua condição física no voleibol.',
      thumbnail: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=225&fit=crop',
      duration: '20:15',
      views: '12.8K',
      likes: '1.1K',
      category: 'condicionamento',
      level: 'Todos',
      instructor: 'Prof. João Oliveira',
      tags: ['condicionamento', 'físico', 'resistência'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 6,
      title: 'Regras do Voleibol - Explicação Completa',
      description: 'Todas as regras oficiais do voleibol explicadas de forma clara e didática.',
      thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=225&fit=crop',
      duration: '16:30',
      views: '45.6K',
      likes: '3.2K',
      category: 'regras',
      level: 'Todos',
      instructor: 'Prof. Carlos Silva',
      tags: ['regras', 'oficial', 'didático'],
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ]

  const filteredVideos = videoLibrary.filter(video => {
    const matchesCategory = selectedCategory === 'todos' || video.category === selectedCategory
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const comments = [
    {
      id: 1,
      author: 'João Silva',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      content: 'Excelente explicação! Muito útil para iniciantes.',
      time: '2 horas atrás',
      likes: 12
    },
    {
      id: 2,
      author: 'Maria Costa',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      content: 'Obrigada pelo vídeo! Vou praticar essas técnicas hoje mesmo.',
      time: '5 horas atrás',
      likes: 8
    },
    {
      id: 3,
      author: 'Pedro Santos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      content: 'Poderia fazer um vídeo sobre bloqueio simples também?',
      time: '1 dia atrás',
      likes: 15
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="volleyball-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Biblioteca de Vídeos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Aprenda técnicas, assista análises e acompanhe treinos com nossa coleção completa
          </motion.p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar vídeos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-volleyball-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer"
                onClick={() => setSelectedVideo(video.id)}
              >
                {/* Thumbnail */}
                <div className="relative h-48">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all duration-300">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2 bg-volleyball-600 text-white px-2 py-1 rounded text-xs font-semibold">
                    {video.level}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {video.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{video.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{video.likes}</span>
                      </div>
                    </div>
                    <span className="text-volleyball-600 font-medium">
                      {video.instructor}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {video.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-lg">
                Nenhum vídeo encontrado com os filtros selecionados.
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {videoLibrary.find(v => v.id === selectedVideo)?.title}
                </h2>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Video Player */}
              <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-6">
                <div className="aspect-video">
                  <iframe
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="Video Player"
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Video Info */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Eye className="h-5 w-5" />
                        <span>{videoLibrary.find(v => v.id === selectedVideo)?.views}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <ThumbsUp className="h-5 w-5" />
                        <span>{videoLibrary.find(v => v.id === selectedVideo)?.likes}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="h-5 w-5" />
                        <span>{videoLibrary.find(v => v.id === selectedVideo)?.duration}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setShowSubtitles(!showSubtitles)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                          showSubtitles
                            ? 'bg-volleyball-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>Legendas</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6">
                    {videoLibrary.find(v => v.id === selectedVideo)?.description}
                  </p>

                  {/* Comments */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <MessageCircle className="h-5 w-5" />
                      <span>Comentários</span>
                    </h3>
                    <div className="space-y-4">
                      {comments.map((comment) => (
                        <div key={comment.id} className="flex space-x-3">
                          <img
                            src={comment.avatar}
                            alt={comment.author}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-gray-900">{comment.author}</span>
                              <span className="text-gray-500 text-sm">{comment.time}</span>
                            </div>
                            <p className="text-gray-700 mb-2">{comment.content}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <button className="flex items-center space-x-1 hover:text-volleyball-600">
                                <ThumbsUp className="h-4 w-4" />
                                <span>{comment.likes}</span>
                              </button>
                              <button className="hover:text-volleyball-600">Responder</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Related Videos */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Vídeos Relacionados
                    </h3>
                    <div className="space-y-3">
                      {videoLibrary.slice(0, 3).map((video) => (
                        <div key={video.id} className="flex space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-20 h-12 rounded object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">
                              {video.title}
                            </h4>
                            <p className="text-xs text-gray-500">{video.instructor}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <Eye className="h-3 w-3" />
                              <span>{video.views}</span>
                              <Clock className="h-3 w-3" />
                              <span>{video.duration}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* English Learning Integration */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Vídeos com Legendas Bilíngues
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Assista aos vídeos com legendas em português e inglês para aprender 
              o vocabulário técnico enquanto melhora suas habilidades
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
              {[
                { pt: "Player", en: "Player" },
                { pt: "Vídeo", en: "Video" },
                { pt: "Legendas", en: "Subtitles" },
                { pt: "Técnica", en: "Technique" },
                { pt: "Análise", en: "Analysis" },
                { pt: "Treino", en: "Training" },
                { pt: "Comentários", en: "Comments" },
                { pt: "Visualizações", en: "Views" }
              ].map((term, index) => (
                <div key={index} className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-white font-semibold">{term.pt}</div>
                  <div className="text-blue-200 text-sm">{term.en}</div>
                </div>
              ))}
            </div>
            
            <a
              href="/ingles"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
            >
              <BookOpen className="h-5 w-5" />
              <span>Ativar Modo Bilíngue</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
