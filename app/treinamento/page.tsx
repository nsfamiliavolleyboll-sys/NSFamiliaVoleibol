'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Clock, Target, Users, BookOpen, Star, Trophy, Zap, Heart, Brain } from 'lucide-react'

export default function Treinamento() {
  const [selectedLevel, setSelectedLevel] = useState('iniciante')
  const [selectedTechnique, setSelectedTechnique] = useState('saque')

  const levels = [
    { id: 'iniciante', label: 'Iniciante', icon: BookOpen, color: 'bg-green-500' },
    { id: 'intermediario', label: 'Intermediário', icon: Target, color: 'bg-yellow-500' },
    { id: 'avancado', label: 'Avançado', icon: Trophy, color: 'bg-red-500' }
  ]

  const techniques = [
    {
      id: 'saque',
      name: 'Saque',
      description: 'Aprenda diferentes tipos de saque e como executá-los corretamente',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      tips: [
        'Posicione-se corretamente atrás da linha de fundo',
        'Mantenha os olhos na bola durante todo o movimento',
        'Use o peso do corpo para gerar potência',
        'Varie a direção e velocidade do saque'
      ],
      exercises: [
        'Saque com bola parada (10 repetições)',
        'Saque com movimento (15 repetições)',
        'Saque direcionado (20 repetições)'
      ]
    },
    {
      id: 'passe',
      name: 'Passe',
      description: 'Domine a técnica de passe, base de todo o jogo',
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      tips: [
        'Mantenha os braços estendidos e unidos',
        'Use as pernas para amortecer o impacto',
        'Direcione a bola para o levantador',
        'Mantenha a bola alta e controlada'
      ],
      exercises: [
        'Passe com parceiro (20 repetições)',
        'Passe contra parede (15 repetições)',
        'Passe em movimento (25 repetições)'
      ]
    },
    {
      id: 'levantamento',
      name: 'Levantamento',
      description: 'Desenvolva a precisão e timing do levantamento',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop',
      tips: [
        'Posicione-se rapidamente sob a bola',
        'Use os dedos para controlar a direção',
        'Varie a altura e velocidade',
        'Comunique-se com os atacantes'
      ],
      exercises: [
        'Levantamento parado (15 repetições)',
        'Levantamento em movimento (20 repetições)',
        'Levantamento com variação (25 repetições)'
      ]
    },
    {
      id: 'ataque',
      name: 'Ataque',
      description: 'Aprenda a finalizar pontos com eficiência',
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      tips: [
        'Aproxime-se com velocidade',
        'Salte no momento certo',
        'Acompanhe a bola com os olhos',
        'Varie a direção do ataque'
      ],
      exercises: [
        'Ataque contra bloqueio (20 repetições)',
        'Ataque com diferentes ângulos (25 repetições)',
        'Ataque em situação de jogo (30 repetições)'
      ]
    },
    {
      id: 'bloqueio',
      name: 'Bloqueio',
      description: 'Domine a arte de interceptar ataques',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      tips: [
        'Posicione-se próximo à rede',
        'Salte no momento exato',
        'Estenda os braços sobre a rede',
        'Trabalhe em equipe com o bloqueio duplo'
      ],
      exercises: [
        'Bloqueio parado (15 repetições)',
        'Bloqueio em movimento (20 repetições)',
        'Bloqueio duplo (25 repetições)'
      ]
    },
    {
      id: 'defesa',
      name: 'Defesa',
      description: 'Desenvolva a capacidade de salvar bolas difíceis',
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop',
      tips: [
        'Mantenha-se sempre em posição de prontidão',
        'Use o antebraço para defender',
        'Dirija a bola para o levantador',
        'Antecipe o movimento do atacante'
      ],
      exercises: [
        'Defesa de bolas baixas (20 repetições)',
        'Defesa em mergulho (15 repetições)',
        'Defesa em situação de jogo (25 repetições)'
      ]
    }
  ]

  const trainingPrograms = {
    iniciante: {
      title: 'Programa Iniciante',
      duration: '4 semanas',
      description: 'Programa ideal para quem está começando no voleibol',
      workouts: [
        {
          day: 'Segunda-feira',
          focus: 'Fundamentos',
          exercises: ['Saque básico', 'Passe', 'Posicionamento'],
          duration: '60 min'
        },
        {
          day: 'Quarta-feira',
          focus: 'Coordenação',
          exercises: ['Movimentação', 'Recepção', 'Comunicação'],
          duration: '60 min'
        },
        {
          day: 'Sexta-feira',
          focus: 'Condicionamento',
          exercises: ['Corrida', 'Alongamento', 'Jogos recreativos'],
          duration: '45 min'
        }
      ]
    },
    intermediario: {
      title: 'Programa Intermediário',
      duration: '6 semanas',
      description: 'Para jogadores que já dominam o básico',
      workouts: [
        {
          day: 'Segunda-feira',
          focus: 'Técnicas Avançadas',
          exercises: ['Saque com efeito', 'Levantamento preciso', 'Ataque variado'],
          duration: '75 min'
        },
        {
          day: 'Quarta-feira',
          focus: 'Táticas',
          exercises: ['Sistemas de jogo', 'Bloqueio coordenado', 'Defesa posicional'],
          duration: '75 min'
        },
        {
          day: 'Sexta-feira',
          focus: 'Físico',
          exercises: ['Força', 'Agilidade', 'Resistência'],
          duration: '60 min'
        }
      ]
    },
    avancado: {
      title: 'Programa Avançado',
      duration: '8 semanas',
      description: 'Para jogadores experientes que buscam excelência',
      workouts: [
        {
          day: 'Segunda-feira',
          focus: 'Elite',
          exercises: ['Técnicas profissionais', 'Análise de vídeo', 'Mental'],
          duration: '90 min'
        },
        {
          day: 'Quarta-feira',
          focus: 'Competitivo',
          exercises: ['Simulação de jogos', 'Pressão', 'Decisões rápidas'],
          duration: '90 min'
        },
        {
          day: 'Sexta-feira',
          focus: 'Performance',
          exercises: ['Pico de forma', 'Recuperação', 'Preparação mental'],
          duration: '75 min'
        }
      ]
    }
  }

  const physicalBenefits = [
    {
      title: 'Condicionamento Físico',
      icon: Heart,
      color: 'bg-red-500',
      benefits: [
        'Melhora a capacidade cardiovascular',
        'Fortalece músculos do core',
        'Aumenta a resistência muscular',
        'Melhora a coordenação motora'
      ]
    },
    {
      title: 'Desenvolvimento Mental',
      icon: Brain,
      color: 'bg-blue-500',
      benefits: [
        'Melhora a concentração',
        'Desenvolve pensamento estratégico',
        'Aumenta a capacidade de decisão',
        'Fortalece a disciplina'
      ]
    },
    {
      title: 'Benefícios Sociais',
      icon: Users,
      color: 'bg-green-500',
      benefits: [
        'Promove trabalho em equipe',
        'Desenvolve liderança',
        'Melhora a comunicação',
        'Cria laços de amizade'
      ]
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
            Treinamento & Dicas
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Evolua suas habilidades com programas de treinamento personalizados e dicas técnicas
          </motion.p>
        </div>
      </section>

      {/* Level Selection */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Escolha Seu Nível
            </h2>
            <p className="text-lg text-gray-600">
              Programas personalizados para cada fase do seu desenvolvimento
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
            {levels.map((level) => {
              const Icon = level.icon
              return (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedLevel === level.id
                      ? `${level.color} text-white border-transparent`
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="font-semibold">{level.label}</span>
                </button>
              )
            })}
          </div>

          {/* Training Program */}
          <motion.div
            key={selectedLevel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-50 rounded-2xl p-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {trainingPrograms[selectedLevel as keyof typeof trainingPrograms].title}
              </h3>
              <p className="text-gray-600 mb-4">
                {trainingPrograms[selectedLevel as keyof typeof trainingPrograms].description}
              </p>
              <div className="inline-flex items-center space-x-2 bg-volleyball-100 text-volleyball-700 px-4 py-2 rounded-lg">
                <Clock className="h-4 w-4" />
                <span className="font-semibold">
                  {trainingPrograms[selectedLevel as keyof typeof trainingPrograms].duration}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trainingPrograms[selectedLevel as keyof typeof trainingPrograms].workouts.map((workout, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">{workout.day}</h4>
                    <span className="text-sm text-volleyball-600 font-medium">{workout.duration}</span>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm font-medium text-volleyball-600">Foco: {workout.focus}</span>
                  </div>
                  <ul className="space-y-2">
                    {workout.exercises.map((exercise, exerciseIndex) => (
                      <li key={exerciseIndex} className="flex items-center space-x-2 text-gray-700">
                        <div className="w-1.5 h-1.5 bg-volleyball-600 rounded-full" />
                        <span className="text-sm">{exercise}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Techniques Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Técnicas do Voleibol
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Domine cada técnica fundamental do voleibol com dicas detalhadas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techniques.map((technique, index) => (
              <motion.div
                key={technique.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <div className="relative h-48">
                  <img
                    src={technique.image}
                    alt={technique.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <button className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all duration-300">
                      <Play className="h-8 w-8 text-white" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {technique.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {technique.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-volleyball-600" />
                        <span>Dicas Principais</span>
                      </h4>
                      <ul className="space-y-1">
                        {technique.tips.slice(0, 2).map((tip, tipIndex) => (
                          <li key={tipIndex} className="text-sm text-gray-700 flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-volleyball-600 rounded-full mt-2 flex-shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                        <Target className="h-4 w-4 text-volleyball-600" />
                        <span>Exercícios</span>
                      </h4>
                      <ul className="space-y-1">
                        {technique.exercises.slice(0, 2).map((exercise, exerciseIndex) => (
                          <li key={exerciseIndex} className="text-sm text-gray-700 flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-volleyball-600 rounded-full mt-2 flex-shrink-0" />
                            <span>{exercise}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Physical Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefícios do Treinamento
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Como o treinamento de voleibol pode transformar sua vida
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {physicalBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className={`${benefit.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {benefit.title}
                  </h3>
                  <ul className="space-y-3 text-left">
                    {benefit.benefits.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-volleyball-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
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
              Aprenda Termos de Treinamento em Inglês
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Expanda seu vocabulário técnico enquanto melhora suas habilidades
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
              {[
                { pt: "Treino", en: "Training" },
                { pt: "Exercício", en: "Exercise" },
                { pt: "Repetições", en: "Reps" },
                { pt: "Aquecimento", en: "Warm-up" },
                { pt: "Alongamento", en: "Stretching" },
                { pt: "Condicionamento", en: "Conditioning" },
                { pt: "Técnica", en: "Technique" },
                { pt: "Performance", en: "Performance" }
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
              <span>Curso Completo de Inglês</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
