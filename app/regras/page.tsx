'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Play, CheckCircle, XCircle, Volume2, Globe, Users, Clock } from 'lucide-react'

export default function Regras() {
  const [selectedRule, setSelectedRule] = useState('basicas')
  const [selectedLanguage, setSelectedLanguage] = useState('pt')
  const [showSimulator, setShowSimulator] = useState(false)

  const ruleCategories = [
    { id: 'basicas', label: 'Regras Básicas', icon: BookOpen },
    { id: 'avancadas', label: 'Regras Avançadas', icon: Globe },
    { id: 'simulador', label: 'Simulador Interativo', icon: Play }
  ]

  const basicRules = {
    pt: [
      {
        title: 'Objetivo do Jogo',
        description: 'Fazer a bola tocar o chão da quadra adversária ou forçar o adversário a cometer um erro.',
        details: [
          'Cada time pode tocar a bola até 3 vezes antes de enviá-la para o outro lado',
          'Um jogador não pode tocar a bola duas vezes consecutivas',
          'A bola deve passar por cima da rede'
        ]
      },
      {
        title: 'Pontuação',
        description: 'O jogo é disputado em sets de 25 pontos (com diferença mínima de 2 pontos).',
        details: [
          'Vence o set quem primeiro alcançar 25 pontos com diferença de 2',
          'Em caso de empate 24x24, o jogo continua até haver diferença de 2 pontos',
          'O jogo é disputado em melhor de 5 sets'
        ]
      },
      {
        title: 'Dimensões da Quadra',
        description: 'A quadra mede 18m x 9m, dividida ao meio por uma rede.',
        details: [
          'Linha central divide a quadra em duas metades iguais',
          'Linha de ataque está a 3m da rede',
          'Altura da rede: 2,43m (masculino) e 2,24m (feminino)'
        ]
      },
      {
        title: 'Rotação',
        description: 'Os jogadores devem rodar no sentido horário a cada saque conquistado.',
        details: [
          'Cada jogador tem uma posição específica na quadra',
          'A rotação acontece quando o time conquista o saque',
          'A ordem de rotação deve ser mantida durante todo o set'
        ]
      }
    ],
    en: [
      {
        title: 'Game Objective',
        description: 'Make the ball touch the opponent\'s court floor or force the opponent to make an error.',
        details: [
          'Each team can touch the ball up to 3 times before sending it to the other side',
          'A player cannot touch the ball twice consecutively',
          'The ball must pass over the net'
        ]
      },
      {
        title: 'Scoring',
        description: 'The game is played in sets of 25 points (with a minimum difference of 2 points).',
        details: [
          'Wins the set whoever first reaches 25 points with a difference of 2',
          'In case of a 24x24 tie, the game continues until there is a difference of 2 points',
          'The game is played in best of 5 sets'
        ]
      },
      {
        title: 'Court Dimensions',
        description: 'The court measures 18m x 9m, divided in half by a net.',
        details: [
          'Central line divides the court into two equal halves',
          'Attack line is 3m from the net',
          'Net height: 2.43m (men) and 2.24m (women)'
        ]
      },
      {
        title: 'Rotation',
        description: 'Players must rotate clockwise after each serve won.',
        details: [
          'Each player has a specific position on the court',
          'Rotation happens when the team wins the serve',
          'The rotation order must be maintained throughout the set'
        ]
      }
    ]
  }

  const advancedRules = {
    pt: [
      {
        title: 'Toque Duplo',
        description: 'Quando um jogador toca a bola duas vezes consecutivamente.',
        examples: [
          'Jogador recebe a bola e ela "gruda" na mão',
          'Toque simultâneo em duas partes diferentes do corpo',
          'Levantamento que toca em ambas as mãos'
        ],
        penalty: 'Ponto para o adversário'
      },
      {
        title: 'Invasão de Rede',
        description: 'Tocar a rede durante a ação de jogo.',
        examples: [
          'Mão toca a rede durante o bloqueio',
          'Pé invade o espaço adversário',
          'Cabeça ou cabelo toca a rede'
        ],
        penalty: 'Ponto para o adversário'
      },
      {
        title: 'Bola na Rede',
        description: 'Situações específicas quando a bola toca a rede.',
        examples: [
          'Bola que toca a rede no saque e entra (válido)',
          'Bola que toca a rede e volta para o mesmo lado',
          'Bola que toca a rede e sai pelas laterais'
        ],
        penalty: 'Varia conforme a situação'
      },
      {
        title: 'Posicionamento',
        description: 'Regras de posicionamento dos jogadores.',
        examples: [
          'Jogadores da linha de ataque não podem atacar atrás da linha de 3m',
          'Levantador deve estar na posição correta',
          'Bloqueadores devem respeitar a zona de bloqueio'
        ],
        penalty: 'Ponto para o adversário'
      }
    ],
    en: [
      {
        title: 'Double Touch',
        description: 'When a player touches the ball twice consecutively.',
        examples: [
          'Player receives the ball and it "sticks" to the hand',
          'Simultaneous touch on two different parts of the body',
          'Set that touches both hands'
        ],
        penalty: 'Point for the opponent'
      },
      {
        title: 'Net Invasion',
        description: 'Touching the net during game action.',
        examples: [
          'Hand touches the net during blocking',
          'Foot invades opponent\'s space',
          'Head or hair touches the net'
        ],
        penalty: 'Point for the opponent'
      },
      {
        title: 'Ball on Net',
        description: 'Specific situations when the ball touches the net.',
        examples: [
          'Ball that touches the net on serve and goes in (valid)',
          'Ball that touches the net and returns to the same side',
          'Ball that touches the net and goes out on the sides'
        ],
        penalty: 'Varies according to the situation'
      },
      {
        title: 'Positioning',
        description: 'Rules for player positioning.',
        examples: [
          'Attack line players cannot attack behind the 3m line',
          'Setter must be in the correct position',
          'Blockers must respect the blocking zone'
        ],
        penalty: 'Point for the opponent'
      }
    ]
  }

  const simulatorScenarios = [
    {
      id: 1,
      scenario: 'Jogador A faz um saque que toca a rede e cai na quadra adversária. O que acontece?',
      options: [
        { text: 'Ponto para o time A', correct: true },
        { text: 'Ponto para o time B', correct: false },
        { text: 'Saque repetido', correct: false }
      ],
      explanation: 'Quando o saque toca a rede e entra na quadra adversária, o ponto é válido para o time que sacou.'
    },
    {
      id: 2,
      scenario: 'Durante um ataque, o jogador toca a rede com a mão. Qual a penalidade?',
      options: [
        { text: 'Ponto para o adversário', correct: true },
        { text: 'Ataque válido', correct: false },
        { text: 'Jogada repetida', correct: false }
      ],
      explanation: 'Tocar a rede durante a ação de jogo (ataque, bloqueio, defesa) resulta em ponto para o adversário.'
    },
    {
      id: 3,
      scenario: 'Um jogador da linha de ataque faz um ataque atrás da linha de 3m. É válido?',
      options: [
        { text: 'Sim, é válido', correct: true },
        { text: 'Não, é falta', correct: false },
        { text: 'Depende da altura', correct: false }
      ],
      explanation: 'Jogadores da linha de ataque podem atacar atrás da linha de 3m, mas não podem saltar antes dela.'
    }
  ]

  const [currentScenario, setCurrentScenario] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    if (simulatorScenarios[currentScenario].options[answerIndex].correct) {
      setScore(score + 1)
    }
  }

  const nextScenario = () => {
    setCurrentScenario(currentScenario + 1)
    setSelectedAnswer(null)
    setShowResult(false)
  }

  const resetSimulator = () => {
    setCurrentScenario(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
  }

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
            Regras do Voleibol
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Aprenda as regras básicas e avançadas do voleibol de forma interativa
          </motion.p>
        </div>
      </section>

      {/* Language Toggle */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setSelectedLanguage('pt')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                selectedLanguage === 'pt'
                  ? 'bg-volleyball-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Português
            </button>
            <button
              onClick={() => setSelectedLanguage('en')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                selectedLanguage === 'en'
                  ? 'bg-volleyball-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </section>

      {/* Rule Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
            {ruleCategories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedRule(category.id)}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedRule === category.id
                      ? 'bg-volleyball-600 text-white border-transparent'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="font-semibold">{category.label}</span>
                </button>
              )
            })}
          </div>

          {/* Basic Rules */}
          {selectedRule === 'basicas' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {basicRules[selectedLanguage as keyof typeof basicRules].map((rule, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl card-hover">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {rule.title}
                  </h3>
                  <p className="text-gray-700 mb-6">
                    {rule.description}
                  </p>
                  <ul className="space-y-3">
                    {rule.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-volleyball-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {/* Advanced Rules */}
          {selectedRule === 'avancadas' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {advancedRules[selectedLanguage as keyof typeof advancedRules].map((rule, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {rule.title}
                    </h3>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {rule.penalty}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-6">
                    {rule.description}
                  </p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Exemplos:</h4>
                    <ul className="space-y-2">
                      {rule.examples.map((example, exampleIndex) => (
                        <li key={exampleIndex} className="flex items-start space-x-3">
                          <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Interactive Simulator */}
          {selectedRule === 'simulador' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              {currentScenario < simulatorScenarios.length ? (
                <div className="bg-white p-8 rounded-xl shadow-lg">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Simulador de Regras
                    </h3>
                    <div className="flex items-center justify-center space-x-4 text-volleyball-600">
                      <Users className="h-5 w-5" />
                      <span>Questão {currentScenario + 1} de {simulatorScenarios.length}</span>
                      <Clock className="h-5 w-5" />
                      <span>Pontuação: {score}</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xl font-semibold text-gray-900 mb-6">
                      {simulatorScenarios[currentScenario].scenario}
                    </h4>
                    
                    <div className="space-y-4">
                      {simulatorScenarios[currentScenario].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(index)}
                          disabled={showResult}
                          className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                            showResult
                              ? option.correct
                                ? 'border-green-500 bg-green-50 text-green-800'
                                : selectedAnswer === index
                                ? 'border-red-500 bg-red-50 text-red-800'
                                : 'border-gray-200 bg-gray-50'
                              : 'border-gray-200 hover:border-volleyball-300 hover:bg-volleyball-50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              showResult
                                ? option.correct
                                  ? 'border-green-500 bg-green-500'
                                  : selectedAnswer === index
                                  ? 'border-red-500 bg-red-500'
                                  : 'border-gray-300'
                                : 'border-gray-300'
                            }`}>
                              {showResult && option.correct && <CheckCircle className="h-4 w-4 text-white" />}
                              {showResult && selectedAnswer === index && !option.correct && <XCircle className="h-4 w-4 text-white" />}
                            </div>
                            <span className="font-medium">{option.text}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 p-6 rounded-lg mb-6"
                    >
                      <h5 className="font-semibold text-gray-900 mb-2">
                        {selectedAnswer !== null && simulatorScenarios[currentScenario].options[selectedAnswer].correct
                          ? 'Correto! 🎉'
                          : 'Incorreto 😔'
                        }
                      </h5>
                      <p className="text-gray-700">
                        {simulatorScenarios[currentScenario].explanation}
                      </p>
                    </motion.div>
                  )}

                  <div className="flex justify-between">
                    {currentScenario > 0 && (
                      <button
                        onClick={() => {
                          setCurrentScenario(currentScenario - 1)
                          setSelectedAnswer(null)
                          setShowResult(false)
                        }}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                      >
                        Anterior
                      </button>
                    )}
                    
                    {currentScenario < simulatorScenarios.length - 1 ? (
                      <button
                        onClick={nextScenario}
                        disabled={!showResult}
                        className={`ml-auto px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                          showResult
                            ? 'bg-volleyball-600 text-white hover:bg-volleyball-700'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Próxima
                      </button>
                    ) : (
                      <div className="ml-auto flex space-x-4">
                        <button
                          onClick={resetSimulator}
                          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                        >
                          Reiniciar
                        </button>
                        <button
                          onClick={() => setSelectedRule('basicas')}
                          className="px-6 py-3 bg-volleyball-600 text-white rounded-lg hover:bg-volleyball-700 transition-colors duration-200"
                        >
                          Finalizar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Parabéns! 🎉
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Você completou o simulador de regras!
                  </p>
                  <div className="text-3xl font-bold text-volleyball-600 mb-6">
                    Pontuação Final: {score}/{simulatorScenarios.length}
                  </div>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={resetSimulator}
                      className="px-6 py-3 bg-volleyball-600 text-white rounded-lg hover:bg-volleyball-700 transition-colors duration-200"
                    >
                      Tentar Novamente
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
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
              Aprenda Regras em Inglês
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Domine o vocabulário técnico das regras do voleibol em inglês
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
              {[
                { pt: "Falta", en: "Fault" },
                { pt: "Ponto", en: "Point" },
                { pt: "Set", en: "Set" },
                { pt: "Rede", en: "Net" },
                { pt: "Saque", en: "Serve" },
                { pt: "Toque", en: "Touch" },
                { pt: "Invasão", en: "Invasion" },
                { pt: "Rotação", en: "Rotation" }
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
