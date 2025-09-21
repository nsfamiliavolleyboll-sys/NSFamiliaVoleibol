'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Eye, Heart, Mail, Phone, MapPin, MessageCircle, Send, Award, Globe, Zap, BookOpen } from 'lucide-react'

export default function Institucional() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const teamMembers = [
    {
      name: 'Carlos Silva',
      role: 'Fundador & CEO',
      bio: 'Ex-jogador profissional de voleibol com 15 anos de experiência. Formado em Educação Física e especialista em treinamento esportivo.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      specialties: ['Treinamento', 'Técnicas', 'Estratégia']
    },
    {
      name: 'Ana Costa',
      role: 'Coordenadora Pedagógica',
      bio: 'Pedagoga especializada em metodologias de ensino esportivo. Desenvolveu programas educacionais para mais de 10.000 estudantes.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      specialties: ['Educação', 'Metodologia', 'Desenvolvimento']
    },
    {
      name: 'Roberto Lima',
      role: 'Especialista em Tecnologia',
      bio: 'Engenheiro de Software com paixão pelo esporte. Criador de algoritmos inovadores para análise e divisão de times.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      specialties: ['Tecnologia', 'Algoritmos', 'Inovação']
    },
    {
      name: 'Maria Santos',
      role: 'Instrutora de Inglês',
      bio: 'Professora de inglês com experiência internacional. Especialista em ensino de idiomas através do contexto esportivo.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      specialties: ['Inglês', 'Internacional', 'Comunicação']
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Paixão pelo Esporte',
      description: 'Acreditamos que o voleibol é mais que um esporte - é uma ferramenta de transformação pessoal e social.'
    },
    {
      icon: Users,
      title: 'Comunidade',
      description: 'Promovemos a união entre jogadores, criando uma rede de apoio e aprendizado mútuo.'
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Buscamos sempre a melhor qualidade em nossos conteúdos, ferramentas e experiências.'
    },
    {
      icon: Globe,
      title: 'Inovação',
      description: 'Utilizamos tecnologia de ponta para criar soluções inovadoras e acessíveis.'
    }
  ]

  const achievements = [
    { number: '10K+', label: 'Usuários Ativos', icon: Users },
    { number: '150+', label: 'Vídeos Educativos', icon: BookOpen },
    { number: '500+', label: 'Times Criados', icon: Target },
    { number: '4.9', label: 'Avaliação Média', icon: Award }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você implementaria o envio do formulário
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.')
    setContactForm({ name: '', email: '', subject: '', message: '' })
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
            Sobre Nós
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Conheça nossa missão, visão e a equipe por trás da plataforma mais completa de voleibol do Brasil
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-volleyball-50 p-8 rounded-xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Target className="h-8 w-8 text-volleyball-600" />
                <h2 className="text-3xl font-bold text-gray-900">Nossa Missão</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Democratizar o acesso ao conhecimento do voleibol, oferecendo ferramentas educacionais, 
                tecnológicas e interativas que permitam a qualquer pessoa aprender, praticar e evoluir 
                no esporte, independentemente do seu nível ou localização.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-blue-50 p-8 rounded-xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Eye className="h-8 w-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-gray-900">Nossa Visão</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Ser a principal referência mundial em educação e tecnologia aplicada ao voleibol, 
                conectando jogadores, treinadores e entusiastas em uma comunidade global que promove 
                o desenvolvimento do esporte e a formação de valores através da prática esportiva.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam todas as nossas ações e decisões
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-lg text-center card-hover"
                >
                  <div className="bg-volleyball-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-volleyball-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conheça os profissionais apaixonados que fazem nossa plataforma acontecer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl overflow-hidden card-hover"
              >
                <div className="relative h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg">{member.name}</h3>
                    <p className="text-blue-200 text-sm">{member.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty, specialtyIndex) => (
                      <span
                        key={specialtyIndex}
                        className="bg-volleyball-100 text-volleyball-700 px-2 py-1 rounded text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-volleyball-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Nossos Números
            </h2>
            <p className="text-xl text-blue-100">
              Resultados que comprovam nosso compromisso com a excelência
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-blue-100">
                    {achievement.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estamos aqui para ajudar. Entre em contato conosco para dúvidas, sugestões ou parcerias
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-volleyball-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-volleyball-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">contato@voleibolpro.com</p>
                    <p className="text-gray-600">suporte@voleibolpro.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-volleyball-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-volleyball-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Telefone</h4>
                    <p className="text-gray-600">+55 (11) 99999-9999</p>
                    <p className="text-gray-600">+55 (11) 3333-3333</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-volleyball-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-volleyball-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Endereço</h4>
                    <p className="text-gray-600">
                      Rua do Voleibol, 123<br />
                      São Paulo - SP, 01234-567<br />
                      Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-volleyball-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="h-6 w-6 text-volleyball-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                    <p className="text-gray-600">+55 (11) 99999-9999</p>
                    <p className="text-sm text-gray-500">Atendimento: 9h às 18h</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span>Resposta Rápida</span>
                </h4>
                <p className="text-gray-600 text-sm">
                  Respondemos todas as mensagens em até 24 horas durante dias úteis. 
                  Para urgências, use o WhatsApp.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-xl"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto
                  </label>
                  <select
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="duvida">Dúvida sobre a plataforma</option>
                    <option value="sugestao">Sugestão de melhoria</option>
                    <option value="parceria">Proposta de parceria</option>
                    <option value="suporte">Suporte técnico</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-volleyball-500 focus:border-transparent"
                    placeholder="Descreva sua mensagem aqui..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-volleyball-600 text-white py-3 px-6 rounded-lg hover:bg-volleyball-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Enviar Mensagem</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
