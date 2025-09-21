'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Users, Trophy, Target, Star, Shuffle, Save, Trash2, Edit, Crown, Zap, Heart } from 'lucide-react'

interface Player {
  id: string
  name: string
  gender: 'masculino' | 'feminino'
  skillLevel: 'iniciante' | 'intermediario' | 'avancado'
  experience: number // anos
  position?: 'levantador' | 'atacante' | 'central' | 'oposto' | 'libero'
  rating: number // 1-10
}

interface Team {
  id: string
  name: string
  players: Player[]
  averageRating: number
  color: string
}

export default function DivisaoTimes() {
  const [players, setPlayers] = useState<Player[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [showAddPlayer, setShowAddPlayer] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [divisionMode, setDivisionMode] = useState<'auto' | 'manual'>('auto')
  const [gameResults, setGameResults] = useState<{
    team1Score: number
    team2Score: number
    winner: number
    rating: number
  } | null>(null)

  const skillLevels = [
    { value: 'iniciante', label: 'Iniciante', color: 'bg-green-500', points: 3 },
    { value: 'intermediario', label: 'Intermediário', color: 'bg-yellow-500', points: 6 },
    { value: 'avancado', label: 'Avançado', color: 'bg-red-500', points: 9 }
  ]

  const positions = [
    { value: 'levantador', label: 'Levantador', icon: '🎯' },
    { value: 'atacante', label: 'Atacante', icon: '⚡' },
    { value: 'central', label: 'Central', icon: '🛡️' },
    { value: 'oposto', label: 'Oposto', icon: '💥' },
    { value: 'libero', label: 'Líbero', icon: '🏃' }
  ]

  const addPlayer = (playerData: Omit<Player, 'id'>) => {
    const newPlayer: Player = {
      ...playerData,
      id: Date.now().toString(),
      rating: calculatePlayerRating(playerData)
    }
    setPlayers([...players, newPlayer])
    setShowAddPlayer(false)
  }

  const calculatePlayerRating = (player: Omit<Player, 'id' | 'rating'>): number => {
    const baseRating = skillLevels.find(s => s.value === player.skillLevel)?.points || 3
    const experienceBonus = Math.min(player.experience * 0.5, 2) // Máximo 2 pontos por experiência
    return Math.min(Math.round(baseRating + experienceBonus), 10)
  }

  const autoDivideTeams = () => {
    if (players.length < 4) {
      alert('É necessário pelo menos 4 jogadores para formar 2 times')
      return
    }

    // Algoritmo de divisão equilibrada
    const sortedPlayers = [...players].sort((a, b) => b.rating - a.rating)
    const team1: Player[] = []
    const team2: Player[] = []
    
    // Distribui jogadores alternadamente para balancear as equipes
    sortedPlayers.forEach((player, index) => {
      if (index % 2 === 0) {
        team1.push(player)
      } else {
        team2.push(player)
      }
    })

    // Ajusta se necessário para manter o equilíbrio
    const team1Rating = team1.reduce((sum, p) => sum + p.rating, 0)
    const team2Rating = team2.reduce((sum, p) => sum + p.rating, 0)
    
    if (Math.abs(team1Rating - team2Rating) > 2 && team1.length > 1 && team2.length > 1) {
      // Troca o jogador de menor rating entre as equipes se a diferença for muito grande
      const team1Min = team1.reduce((min, p) => p.rating < min.rating ? p : min)
      const team2Min = team2.reduce((min, p) => p.rating < min.rating ? p : min)
      
      if (team1Rating > team2Rating && team1Min.rating < team2Min.rating) {
        team1.splice(team1.indexOf(team1Min), 1)
        team2.push(team1Min)
      } else if (team2Rating > team1Rating && team2Min.rating < team1Min.rating) {
        team2.splice(team2.indexOf(team2Min), 1)
        team1.push(team2Min)
      }
    }

    const newTeams: Team[] = [
      {
        id: '1',
        name: 'Time A',
        players: team1,
        averageRating: team1.reduce((sum, p) => sum + p.rating, 0) / team1.length,
        color: 'bg-blue-500'
      },
      {
        id: '2',
        name: 'Time B',
        players: team2,
        averageRating: team2.reduce((sum, p) => sum + p.rating, 0) / team2.length,
        color: 'bg-red-500'
      }
    ]

    setTeams(newTeams)
  }

  const getSkillColor = (skill: string) => {
    return skillLevels.find(s => s.value === skill)?.color || 'bg-gray-500'
  }

  const getSkillLabel = (skill: string) => {
    return skillLevels.find(s => s.value === skill)?.label || skill
  }

  const getPositionIcon = (position: string) => {
    return positions.find(p => p.value === position)?.icon || '🏐'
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
            Divisão de Times
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Crie times equilibrados automaticamente ou monte manualmente seus times ideais
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Players Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <Users className="h-6 w-6 text-volleyball-600" />
                  <span>Jogadores ({players.length})</span>
                </h2>
                <button
                  onClick={() => setShowAddPlayer(true)}
                  className="bg-volleyball-600 text-white px-4 py-2 rounded-lg hover:bg-volleyball-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Adicionar</span>
                </button>
              </div>

              {players.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum jogador adicionado</p>
                  <p className="text-sm text-gray-400">Clique em "Adicionar" para começar</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {players.map((player) => (
                    <div key={player.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{player.name}</h3>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingPlayer(player)}
                            className="text-gray-400 hover:text-volleyball-600"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setPlayers(players.filter(p => p.id !== player.id))}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <div className={`w-3 h-3 rounded-full ${getSkillColor(player.skillLevel)}`} />
                          <span className="text-gray-600">{getSkillLabel(player.skillLevel)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-gray-600">{player.rating}/10</span>
                        </div>
                        {player.position && (
                          <div className="flex items-center space-x-1">
                            <span>{getPositionIcon(player.position)}</span>
                            <span className="text-gray-600">{positions.find(p => p.value === player.position)?.label}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {players.length >= 4 && (
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium text-gray-700">Modo de Divisão:</span>
                    <div className="flex bg-gray-200 rounded-lg p-1">
                      <button
                        onClick={() => setDivisionMode('auto')}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors duration-200 ${
                          divisionMode === 'auto'
                            ? 'bg-volleyball-600 text-white'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Automático
                      </button>
                      <button
                        onClick={() => setDivisionMode('manual')}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors duration-200 ${
                          divisionMode === 'manual'
                            ? 'bg-volleyball-600 text-white'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Manual
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={autoDivideTeams}
                    disabled={players.length < 4}
                    className="w-full bg-volleyball-600 text-white py-3 rounded-lg hover:bg-volleyball-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Shuffle className="h-5 w-5" />
                    <span>Dividir Times</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Teams Section */}
          <div className="lg:col-span-2">
            {teams.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Nenhum Time Formado
                </h3>
                <p className="text-gray-600 mb-6">
                  Adicione pelo menos 4 jogadores e clique em "Dividir Times" para começar
                </p>
                <div className="text-sm text-gray-500">
                  <p>• Algoritmo inteligente para times equilibrados</p>
                  <p>• Considera habilidade, experiência e posição</p>
                  <p>• Análise de balanceamento automática</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                    <Trophy className="h-6 w-6 text-volleyball-600" />
                    <span>Times Formados</span>
                  </h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span>Equilíbrio: {Math.abs(teams[0]?.averageRating - teams[1]?.averageRating).toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {teams.map((team, teamIndex) => (
                    <motion.div
                      key={team.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: teamIndex * 0.1 }}
                      className="bg-white rounded-xl shadow-lg p-6"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${team.color}`} />
                          <h3 className="text-xl font-bold text-gray-900">{team.name}</h3>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Star className="h-5 w-5 text-yellow-500" />
                          <span className="font-semibold text-gray-900">
                            {team.averageRating.toFixed(1)}/10
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {team.players.map((player, playerIndex) => (
                          <div key={player.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-volleyball-100 rounded-full flex items-center justify-center">
                                <span className="text-volleyball-600 font-semibold text-sm">
                                  {player.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{player.name}</p>
                                <p className="text-sm text-gray-600">
                                  {getSkillLabel(player.skillLevel)} • {player.rating}/10
                                </p>
                              </div>
                            </div>
                            {player.position && (
                              <div className="flex items-center space-x-1">
                                <span className="text-lg">{getPositionIcon(player.position)}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Total de Jogadores:</span>
                            <span className="ml-2 font-semibold">{team.players.length}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Rating Médio:</span>
                            <span className="ml-2 font-semibold">{team.averageRating.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Game Results */}
                {teams.length === 2 && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      <span>Resultado do Jogo</span>
                    </h3>
                    
                    {!gameResults ? (
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {teams[0].name} - Sets
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="25"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {teams[1].name} - Sets
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="25"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                            placeholder="0"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                          {teams[gameResults.winner - 1].name} Venceu! 🎉
                        </div>
                        <div className="text-lg text-gray-600 mb-4">
                          {gameResults.team1Score} x {gameResults.team2Score}
                        </div>
                        <div className="flex items-center justify-center space-x-2 text-volleyball-600">
                          <Star className="h-5 w-5" />
                          <span>Avaliação do Algoritmo: {gameResults.rating}/10</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Player Modal */}
      {showAddPlayer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Adicionar Jogador</h3>
            
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              addPlayer({
                name: formData.get('name') as string,
                gender: formData.get('gender') as 'masculino' | 'feminino',
                skillLevel: formData.get('skillLevel') as 'iniciante' | 'intermediario' | 'avancado',
                experience: parseInt(formData.get('experience') as string),
                position: formData.get('position') as any || undefined
              })
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Jogador
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                    placeholder="Digite o nome"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gênero
                  </label>
                  <select
                    name="gender"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                  >
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nível de Habilidade
                  </label>
                  <select
                    name="skillLevel"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                  >
                    <option value="iniciante">Iniciante</option>
                    <option value="intermediario">Intermediário</option>
                    <option value="avancado">Avançado</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experiência (anos)
                  </label>
                  <input
                    type="number"
                    name="experience"
                    min="0"
                    max="20"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Posição (opcional)
                  </label>
                  <select
                    name="position"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                  >
                    <option value="">Selecione uma posição</option>
                    {positions.map((position) => (
                      <option key={position.value} value={position.value}>
                        {position.icon} {position.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddPlayer(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-volleyball-600 text-white rounded-lg hover:bg-volleyball-700 transition-colors duration-200"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
