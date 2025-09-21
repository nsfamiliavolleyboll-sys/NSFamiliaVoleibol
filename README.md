# 🏐 Voleibol Pro - Site Dinâmico e Interativo

Uma plataforma completa de voleibol que une informação, aprendizado, vídeos, comunidade e aplicativos inovadores, oferecendo conteúdo de valor e oportunidades de engajamento para usuários que desejam melhorar no esporte.

## ✨ Características Principais

### 🏠 Página Inicial
- Banner dinâmico com chamadas para novidades
- Destaques rotativos (artigos, treinos, vídeos)
- Integração com Spotify para playlists motivacionais
- Acesso rápido ao app de divisão de times
- Aplicativo didático de inglês integrado

### 📚 Informações Relevantes
- Linha do tempo interativa sobre a história do voleibol
- Infográficos sobre benefícios físicos e mentais
- Curiosidades sobre atletas e campeonatos
- Termos bilíngues (PT/EN) para aprendizado

### 🏐 Treinamento & Dicas
- Programas personalizados por nível (iniciante, intermediário, avançado)
- Técnicas detalhadas com exercícios práticos
- Rotinas de treino com duração específica
- Benefícios físicos, mentais e sociais

### 📖 Regras Interativas
- Cards interativos com regras básicas e avançadas
- Simulador visual de regras complexas
- Modo bilíngue para aprendizado de inglês
- Sistema de quiz com pontuação

### 🎥 Biblioteca de Vídeos
- Player integrado com comentários em tempo real
- Filtros por categoria e nível
- Sistema de busca avançado
- Playlists personalizadas
- Legendas bilíngues

### ⚖️ Divisão de Times (App Integrado)
- Cadastro de jogadores com habilidades
- Algoritmo inteligente de divisão automática
- Seleção manual de times
- Sistema de feedback pós-jogo
- Ranking dinâmico e estatísticas

### 🌍 Aprendizado de Inglês
- Vocabulário técnico do voleibol
- Pronúncia com áudio integrado
- Sistema de quiz gamificado
- Progressão por níveis
- Conquistas e badges

### 🏢 Institucional
- Missão, visão e valores
- Apresentação da equipe
- Formulário de contato dinâmico
- Estatísticas da plataforma

## 🚀 Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Player de Vídeo**: React Player
- **Notificações**: React Hot Toast
- **Formulários**: React Hook Form

## 📦 Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/voleibol-pro.git
cd voleibol-pro
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute o projeto em modo de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

4. **Acesse a aplicação**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏗️ Estrutura do Projeto

```
voleibol-pro/
├── app/                    # Páginas da aplicação (App Router)
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página inicial
│   ├── informacoes/      # Página de informações
│   ├── treinamento/      # Página de treinamento
│   ├── regras/           # Página de regras
│   ├── videos/           # Biblioteca de vídeos
│   ├── times/            # App de divisão de times
│   ├── ingles/           # Aplicativo de inglês
│   └── institucional/    # Página institucional
├── components/           # Componentes reutilizáveis
│   ├── Navbar.tsx       # Navegação principal
│   └── Footer.tsx       # Rodapé
├── public/              # Arquivos estáticos
├── tailwind.config.js   # Configuração do Tailwind
├── next.config.js       # Configuração do Next.js
└── package.json         # Dependências do projeto
```

## 🎯 Funcionalidades Implementadas

### ✅ Concluído
- [x] Estrutura inicial do projeto
- [x] Página inicial com banner dinâmico
- [x] Seção de informações com linha do tempo
- [x] Área de treinamento e dicas
- [x] Regras interativas com simulador
- [x] Biblioteca de vídeos
- [x] App de divisão de times
- [x] Aplicativo de aprendizado de inglês
- [x] Página institucional
- [x] Integração com Spotify
- [x] Design responsivo mobile-first

### 🔄 Em Desenvolvimento
- [ ] Sistema de gamificação completo
- [ ] Badges e conquistas avançadas
- [ ] Chat em tempo real
- [ ] Sistema de usuários
- [ ] Banco de dados
- [ ] Autenticação

## 🎨 Design System

### Cores Principais
- **Primary**: Volleyball Blue (#0ea5e9)
- **Secondary**: Volleyball Dark (#0284c7)
- **Accent**: Success Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)

### Tipografia
- **Fonte Principal**: Inter (Google Fonts)
- **Hierarquia**: H1 (4xl-6xl), H2 (3xl-4xl), H3 (2xl), Body (base)

### Componentes
- Cards com hover effects
- Botões com estados interativos
- Formulários com validação
- Modais responsivos
- Navegação mobile-first

## 📱 Responsividade

O projeto foi desenvolvido com abordagem **mobile-first**, garantindo experiência otimizada em:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm run start

# Linting
npm run lint
```

## 🌟 Destaques Técnicos

### Algoritmo de Divisão de Times
- Considera habilidade, experiência e posição
- Balanceamento automático por rating
- Sistema de feedback para melhoria contínua

### Sistema de Aprendizado
- Progressão gamificada
- Pronúncia integrada com Web Speech API
- Quiz adaptativo por nível

### Performance
- Lazy loading de componentes
- Otimização de imagens
- Animações suaves com Framer Motion

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

- **Email**: clebernobia@gmail.com
- **Website**: [www.voleibolpro.com](https://www.voleibolpro.com)
- **LinkedIn**: [Voleibol Pro](https://linkedin.com/company/voleibol-pro)

## 🙏 Agradecimentos

- Comunidade de voleibol brasileira
- Desenvolvedores da stack React/Next.js
- Contribuidores do projeto

---

**Voleibol Pro** - Transformando a paixão pelo voleibol em conhecimento e conexão! 🏐✨
