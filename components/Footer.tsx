import Link from 'next/link'
import { Volleyball, Mail, Phone, MapPin, Instagram, Music, BookOpen } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Volleyball className="h-8 w-8 text-volleyball-400" />
              <span className="text-2xl font-bold">Voleibol Pro</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Sua plataforma completa para aprender, treinar e evoluir no voleibol. 
              Conecte-se com outros jogadores, aprenda técnicas, divida times e 
              melhore seu inglês enquanto pratica seu esporte favorito.
            </p>
            
            {/* Quick Access */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://open.spotify.com/playlist/37i9dQZF1DX8S0uQvJ4gaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Music className="h-4 w-4" />
                <span>Spotify</span>
              </Link>
              <Link
                href="/ingles"
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <BookOpen className="h-4 w-4" />
                <span>Aprender Inglês</span>
              </Link>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/informacoes" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                  Informações
                </Link>
              </li>
              <li>
                <Link href="/treinamento" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                  Treinamento
                </Link>
              </li>
              <li>
                <Link href="/regras" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                  Regras do Voleibol
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                  Vídeos
                </Link>
              </li>
              <li>
                <Link href="/times" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                  Divisão de Times
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-volleyball-400" />
                <span className="text-gray-300">clebernobia@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-volleyball-400" />
                <span className="text-gray-300">+55 (11) 99999-9999</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-volleyball-400 mt-1" />
                <span className="text-gray-300">São Paulo, SP - Brasil</span>
              </li>
            </ul>

            {/* Redes Sociais */}
            <div className="flex space-x-4 mt-6">
              <Link href="#" className="text-gray-300 hover:text-volleyball-400 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Voleibol Pro. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacidade" className="text-gray-400 hover:text-volleyball-400 text-sm transition-colors duration-200">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-gray-400 hover:text-volleyball-400 text-sm transition-colors duration-200">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
