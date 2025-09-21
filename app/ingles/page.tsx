'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Play, Volume2, CheckCircle, XCircle, Star, Trophy, Target, Zap, Globe, Users, Clock } from 'lucide-react'

export default function AprenderIngles() {
  const [currentLevel, setCurrentLevel] = useState('iniciante')
  const [currentLesson, setCurrentLesson] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)

  const levels = [
    { id: 'iniciante', label: 'Iniciante', color: 'bg-green-500', icon: BookOpen },
    { id: 'intermediario', label: 'Intermediário', color: 'bg-yellow-500', icon: Target },
    { id: 'avancado', label: 'Avançado', color: 'bg-red-500', icon: Trophy }
  ]

  const vocabularyLessons = {
    iniciante: [
      {
        id: 1,
        title: 'Termos Básicos',
        description: 'Aprenda os termos fundamentais do voleibol',
        words: [
          { pt: 'Bola', en: 'Ball', pronunciation: '/bɔːl/', example: 'The ball is round.' },
          { pt: 'Rede', en: 'Net', pronunciation: '/net/', example: 'The net is high.' },
          { pt: 'Quadra', en: 'Court', pronunciation: '/kɔːrt/', example: 'The court is big.' },
          { pt: 'Time', en: 'Team', pronunciation: '/tiːm/', example: 'Our team is strong.' },
          { pt: 'Jogador', en: 'Player', pronunciation: '/ˈpleɪər/', example: 'He is a good player.' }
        ],
        quiz: [
          {
            question: 'Como se diz "bola" em inglês?',
            options: ['Ball', 'Balloon', 'Basket', 'Box'],
            correct: 0,
            explanation: 'Ball é a tradução correta para bola.'
          },
          {
            question: 'Qual é a pronúncia de "net"?',
            options: ['/nɪt/', '/net/', '/nɔːt/', '/nʌt/'],
            correct: 1,
            explanation: 'A pronúncia correta é /net/.'
          }
        ]
      },
      {
        id: 2,
        title: 'Ações do Jogo',
        description: 'Verbos essenciais do voleibol',
        words: [
          { pt: 'Jogar', en: 'Play', pronunciation: '/pleɪ/', example: 'We play volleyball.' },
          { pt: 'Pular', en: 'Jump', pronunciation: '/dʒʌmp/', example: 'Jump high!' },
          { pt: 'Correr', en: 'Run', pronunciation: '/rʌn/', example: 'Run to the ball.' },
          { pt: 'Atacar', en: 'Attack', pronunciation: '/əˈtæk/', example: 'Attack the ball!' },
          { pt: 'Defender', en: 'Defend', pronunciation: '/dɪˈfend/', example: 'Defend well!' }
        ],
        quiz: [
          {
            question: 'Como se diz "atacar" em inglês?',
            options: ['Attack', 'Defend', 'Jump', 'Run'],
            correct: 0,
            explanation: 'Attack é a tradução correta para atacar.'
          }
        ]
      }
    ],
    intermediario: [
      {
        id: 1,
        title: 'Técnicas Avançadas',
        description: 'Termos técnicos do voleibol',
        words: [
          { pt: 'Saque', en: 'Serve', pronunciation: '/sɜːrv/', example: 'His serve is powerful.' },
          { pt: 'Passe', en: 'Pass', pronunciation: '/pæs/', example: 'Good pass!' },
          { pt: 'Levantamento', en: 'Set', pronunciation: '/set/', example: 'Perfect set!' },
          { pt: 'Bloqueio', en: 'Block', pronunciation: '/blɒk/', example: 'Great block!' },
          { pt: 'Defesa', en: 'Dig', pronunciation: '/dɪɡ/', example: 'Nice dig!' }
        ],
        quiz: [
          {
            question: 'Qual é a tradução de "bloqueio"?',
            options: ['Block', 'Blow', 'Blue', 'Blow'],
            correct: 0,
            explanation: 'Block é a tradução correta para bloqueio.'
          },
          {
            question: 'Como se pronuncia "serve"?',
            options: ['/sɪrv/', '/sɜːrv/', '/sɑːrv/', '/sərv/'],
            correct: 1,
            explanation: 'A pronúncia correta é /sɜːrv/.'
          }
        ]
      }
    ],
    avancado: [
      {
        id: 1,
        title: 'Terminologia Profissional',
        description: 'Vocabulário usado por jogadores profissionais',
        words: [
          { pt: 'Rally', en: 'Rally', pronunciation: '/ˈræli/', example: 'What a long rally!' },
          { pt: 'Ace', en: 'Ace', pronunciation: '/eɪs/', example: 'That was an ace serve!' },
          { pt: 'Spike', en: 'Spike', pronunciation: '/spaɪk/', example: 'Powerful spike!' },
          { pt: 'Dink', en: 'Dink', pronunciation: '/dɪŋk/', example: 'Smart dink shot!' },
          { pt: 'Side-out', en: 'Side-out', pronunciation: '/ˈsaɪd aʊt/', example: 'Side-out to us!' }
        ],
        quiz: [
          {
            question: 'O que significa "ace" no voleibol?',
            options: ['Ponto direto no saque', 'Erro no saque', 'Bloqueio perfeito', 'Ataque forte'],
            correct: 0,
            explanation: 'Ace é um ponto direto no saque, sem que o adversário consiga tocar na bola.'
          }
        ]
      }
    ]
  }

  const currentLessonData = vocabularyLessons[currentLevel as keyof typeof vocabularyLessons][currentLesson]
  const currentQuiz = currentLessonData.quiz[0] // Simplificado para uma pergunta por lição

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    if (currentQuiz.options[answerIndex] === currentQuiz.options[currentQuiz.correct]) {
      setScore(score + 1)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }
  }

  const nextLesson = () => {
    const lessons = vocabularyLessons[currentLevel as keyof typeof vocabularyLessons]
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
    } else {
      // Avançar para o próximo nível ou voltar ao início
      const levelIndex = levels.findIndex(l => l.id === currentLevel)
      if (levelIndex < levels.length - 1) {
        setCurrentLevel(levels[levelIndex + 1].id)
        setCurrentLesson(0)
      } else {
        setCurrentLevel('iniciante')
        setCurrentLesson(0)
      }
    }
    setSelectedAnswer(null)
    setShowResult(false)
  }

  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word)
      utterance.lang = 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  const achievements = [
    { id: 'first_lesson', title: 'Primeira Lição', description: 'Complete sua primeira lição', icon: Star, unlocked: score > 0 },
    { id: 'streak_5', title: 'Sequência de 5', description: 'Acerte 5 questões seguidas', icon: Zap, unlocked: streak >= 5 },
    { id: 'vocabulary_master', title: 'Mestre do Vocabulário', description: 'Aprenda 50 palavras', icon: Trophy, unlocked: score >= 50 },
    { id: 'perfect_score', title: 'Pontuação Perfeita', description: 'Acertar todas as questões', icon: Target, unlocked: streak >= 10 }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Aprenda Inglês com Vôlei
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Combine sua paixão pelo voleibol com o aprendizado do inglês. 
            Aprenda termos técnicos, regras e expressões comuns no esporte.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
                <span>Progresso</span>
              </h2>

              {/* Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Pontuação:</span>
                  <span className="font-semibold text-gray-900">{score}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Sequência:</span>
                  <span className="font-semibold text-green-600">{streak}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Nível:</span>
                  <span className="font-semibold text-blue-600 capitalize">{currentLevel}</span>
                </div>
              </div>

              {/* Level Selection */}
              <div className="space-y-2 mb-6">
                <h3 className="font-semibold text-gray-900">Níveis:</h3>
                {levels.map((level) => {
                  const Icon = level.icon
                  return (
                    <button
                      key={level.id}
                      onClick={() => {
                        setCurrentLevel(level.id)
                        setCurrentLesson(0)
                        setSelectedAnswer(null)
                        setShowResult(false)
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                        currentLevel === level.id
                          ? `${level.color} text-white`
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{level.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Achievements */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Conquistas:</h3>
                <div className="space-y-2">
                  {achievements.map((achievement) => {
                    const Icon = achievement.icon
                    return (
                      <div
                        key={achievement.id}
                        className={`flex items-center space-x-2 p-2 rounded-lg ${
                          achievement.unlocked
                            ? 'bg-yellow-50 border border-yellow-200'
                            : 'bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${
                          achievement.unlocked ? 'text-yellow-600' : 'text-gray-400'
                        }`} />
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${
                            achievement.unlocked ? 'text-yellow-800' : 'text-gray-500'
                          }`}>
                            {achievement.title}
                          </p>
                          <p className={`text-xs ${
                            achievement.unlocked ? 'text-yellow-600' : 'text-gray-400'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {currentLessonData.title}
                  </h2>
                  <p className="text-gray-600">{currentLessonData.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowTranslation(!showTranslation)}
                    className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                      showTranslation
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    <Globe className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Vocabulary Words */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {currentLessonData.words.map((word, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{word.pt}</h3>
                      <button
                        onClick={() => speakWord(word.en)}
                        className="text-blue-600 hover:text-blue-700 transition-colors duration-200"
                      >
                        <Volume2 className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xl font-bold text-blue-600">{word.en}</div>
                      <div className="text-sm text-gray-500">{word.pronunciation}</div>
                      <div className="text-sm text-gray-700 italic">"{word.example}"</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quiz Section */}
              <div className="border-t pt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  <span>Teste Seu Conhecimento</span>
                </h3>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    {currentQuiz.question}
                  </h4>

                  <div className="space-y-3 mb-6">
                    {currentQuiz.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showResult}
                        className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                          showResult
                            ? index === currentQuiz.correct
                              ? 'border-green-500 bg-green-50 text-green-800'
                              : selectedAnswer === index
                              ? 'border-red-500 bg-red-50 text-red-800'
                              : 'border-gray-200 bg-gray-50'
                            : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            showResult
                              ? index === currentQuiz.correct
                                ? 'border-green-500 bg-green-500'
                                : selectedAnswer === index
                                ? 'border-red-500 bg-red-500'
                                : 'border-gray-300'
                              : 'border-gray-300'
                          }`}>
                            {showResult && index === currentQuiz.correct && <CheckCircle className="h-4 w-4 text-white" />}
                            {showResult && selectedAnswer === index && index !== currentQuiz.correct && <XCircle className="h-4 w-4 text-white" />}
                          </div>
                          <span className="font-medium">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-4 rounded-lg mb-6"
                    >
                      <h5 className="font-semibold text-gray-900 mb-2">
                        {selectedAnswer === currentQuiz.correct ? 'Correto! 🎉' : 'Incorreto 😔'}
                      </h5>
                      <p className="text-gray-700">{currentQuiz.explanation}</p>
                    </motion.div>
                  )}

                  <div className="flex justify-end">
                    <button
                      onClick={nextLesson}
                      disabled={!showResult}
                      className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                        showResult
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Próxima Lição
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Dicas para Aprender
            </h2>
            <p className="text-xl text-blue-100">
              Maximize seu aprendizado com essas estratégias
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Volume2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pratique a Pronúncia</h3>
              <p className="text-blue-100">
                Use o botão de áudio para ouvir e repetir as palavras. 
                A pronúncia correta é fundamental para a comunicação.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Mantenha a Sequência</h3>
              <p className="text-blue-100">
                Acertar questões consecutivas aumenta sua pontuação e 
                ajuda a consolidar o aprendizado.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Use no Contexto</h3>
              <p className="text-blue-100">
                Aprenda as palavras no contexto do voleibol. 
                Isso facilita a memorização e aplicação prática.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
