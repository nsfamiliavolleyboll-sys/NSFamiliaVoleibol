'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Heart, Brain, Trophy, Users, Globe, Star, BookOpen } from 'lucide-react'

export default function Informacoes() {
  const [activeTimeline, setActiveTimeline] = useState(0)

  const timelineEvents = [
    {
      year: "1895",
      title: "Criação do Voleibol",
      description: "William G. Morgan cria o voleibol em Holyoke, Massachusetts, como uma alternativa ao basquete para pessoas mais velhas.",
      icon: Globe,
      color: "bg-blue-500"
    },
    {
      year: "1916",
      title: "Chegada ao Brasil",
      description: "O voleibol chega ao Brasil através da Associação Cristã de Moços (ACM) em São Paulo.",
      icon: Globe,
      color: "bg-green-500"
    },
    {
      year: "1947",
      title: "FIVB Fundada",
      description: "Fundação da Federação Internacional de Voleibol (FIVB) em Paris, França.",
      icon: Trophy,
      color: "bg-yellow-500"
    },
    {
      year: "1964",
      title: "Olimpíadas de Tóquio",
      description: "O voleibol torna-se esporte olímpico oficial nos Jogos Olímpicos de Tóquio.",
      icon: Star,
      color: "bg-purple-500"
    },
    {
      year: "1984",
      title: "Voleibol de Praia",
      description: "Primeira competição oficial de voleibol de praia em Redondo Beach, California.",
      icon: Globe,
      color: "bg-orange-500"
    },
    {
      year: "1996",
      title: "Vôlei de Praia Olímpico",
      description: "O voleibol de praia torna-se esporte olímpico oficial nos Jogos de Atlanta.",
      icon: Star,
      color: "bg-red-500"
    }
  ]

  const benefits = [
    {
      title: "Benefícios Físicos",
      icon: Heart,
      color: "bg-red-500",
      benefits: [
        "Melhora a coordenação motora",
        "Fortalece músculos e ossos",
        "Aumenta a resistência cardiovascular",
        "Melhora a flexibilidade e agilidade",
        "Queima calorias e ajuda no controle de peso"
      ]
    },
    {
      title: "Benefícios Mentais",
      icon: Brain,
      color: "bg-blue-500",
      benefits: [
        "Reduz o estresse e ansiedade",
        "Melhora a concentração",
        "Desenvolve o trabalho em equipe",
        "Aumenta a autoestima",
        "Melhora a capacidade de tomada de decisões"
      ]
    },
    {
      title: "Benefícios Sociais",
      icon: Users,
      color: "bg-green-500",
      benefits: [
        "Promove socialização",
        "Desenvolve liderança",
        "Melhora a comunicação",
        "Cria laços de amizade",
        "Ensina respeito e fair play"
      ]
    }
  ]

  const curiosities = [
    {
      question: "Você sabia?",
      fact: "O voleibol foi criado como uma alternativa mais suave ao basquete para pessoas mais velhas.",
      icon: BookOpen
    },
    {
      question: "Recorde Mundial",
      fact: "O recorde mundial de maior número de toques em uma jogada é de 178 toques!",
      icon: Trophy
    },
    {
      question: "Curiosidade",
      fact: "A rede de voleibol tem 2,43m de altura para homens e 2,24m para mulheres.",
      icon: Star
    },
    {
      question: "História",
      fact: "O Brasil é o único país a ter conquistado o ouro olímpico tanto no vôlei de quadra quanto na praia.",
      icon: Globe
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
            Informações do Voleibol
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Descubra a rica história, benefícios e curiosidades do esporte mais popular do Brasil
          </motion.p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Linha do Tempo do Voleibol
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Uma jornada através da história do voleibol, desde sua criação até os dias atuais
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-volleyball-200 hidden md:block" />
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => {
                const Icon = event.icon
                const isLeft = index % 2 === 0
                
                return (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`relative flex items-center ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col`}
                  >
                    {/* Content */}
                    <div className={`w-full md:w-5/12 ${
                      isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                    } text-center md:text-left`}>
                      <div className="bg-white p-6 rounded-xl shadow-lg card-hover">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`${event.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <div className="text-volleyball-600 font-bold text-lg">
                              {event.year}
                            </div>
                          </div>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {event.title}
                        </h3>
                        <p className="text-gray-600">
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Center Dot */}
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-volleyball-600 rounded-full border-4 border-white shadow-lg z-10" />

                    {/* Spacer */}
                    <div className="w-full md:w-5/12" />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefícios do Voleibol
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubra como o voleibol pode transformar sua vida física, mental e social
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-8 rounded-xl card-hover"
                >
                  <div className={`${category.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {category.title}
                  </h3>
                  <ul className="space-y-3">
                    {category.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-volleyball-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Curiosities Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Você Sabia?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Curiosidades incríveis sobre o mundo do voleibol
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {curiosities.map((curiosity, index) => {
              const Icon = curiosity.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl shadow-lg card-hover"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-volleyball-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-volleyball-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-volleyball-600 mb-2">
                        {curiosity.question}
                      </h3>
                      <p className="text-gray-700">
                        {curiosity.fact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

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
              Aprenda Termos em Inglês
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Que tal aprender os principais termos do voleibol em inglês? 
              Aprenda enquanto descobre mais sobre o esporte!
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { pt: "Saque", en: "Serve" },
                { pt: "Passe", en: "Pass" },
                { pt: "Levantamento", en: "Set" },
                { pt: "Ataque", en: "Spike" },
                { pt: "Bloqueio", en: "Block" },
                { pt: "Defesa", en: "Dig" },
                { pt: "Rede", en: "Net" },
                { pt: "Quadra", en: "Court" }
              ].map((term, index) => (
                <div key={index} className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-white font-semibold">{term.pt}</div>
                  <div className="text-blue-200 text-sm">{term.en}</div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <a
                href="/ingles"
                className="inline-flex items-center space-x-2 bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
              >
                <BookOpen className="h-5 w-5" />
                <span>Aprender Mais Termos</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
