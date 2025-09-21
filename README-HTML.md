# 🏐 N&S Família Voleibol - Versão HTML/CSS/JavaScript

Uma versão completa do site de voleibol desenvolvida em **HTML puro**, **CSS** e **JavaScript vanilla**, sem dependências de frameworks.

## 🎨 Identidade Visual

O site utiliza a identidade visual da marca **N&S Família Voleibol** com:
- **Cores principais**: Vermelho (#dc2626), Preto (#1a1a1a), Dourado (#fbbf24)
- **Logo**: Design circular com bola de voleibol e tipografia moderna
- **Paleta completa**: Disponível no arquivo `colors.css`

## ✨ Características

### 🎯 **Funcionalidades Implementadas**

- ✅ **Página Inicial** com slider dinâmico
- ✅ **Informações** com linha do tempo interativa
- ✅ **Treinamento** com programas por nível
- ✅ **Regras** com simulador de quiz
- ✅ **Divisão de Times** com algoritmo inteligente
- ✅ **Aprendizado de Inglês** gamificado
- ✅ **Design Responsivo** mobile-first
- ✅ **Animações** suaves e interativas
- ✅ **Integração com Spotify**
- ✅ **Navegação** fluida entre páginas

### 🛠️ **Tecnologias Utilizadas**

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com Flexbox/Grid
- **JavaScript ES6+** - Funcionalidades interativas
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia (Inter)

## 📁 **Estrutura de Arquivos**

```
voleibol-pro-html/
├── index.html              # Página inicial
├── informacoes.html        # Página de informações
├── treinamento.html        # Página de treinamento
├── times.html             # App de divisão de times
├── ingles.html            # App de aprendizado de inglês
├── logo.html              # Visualização do logo
├── styles.css             # Estilos principais
├── pages.css              # Estilos das páginas específicas
├── colors.css             # Paleta de cores da marca
├── script.js              # JavaScript principal
├── pages.js               # JavaScript das páginas
└── README-HTML.md         # Este arquivo
```

## 🚀 **Como Usar**

### **Opção 1: Abrir Diretamente**
1. Baixe todos os arquivos
2. Abra `index.html` no seu navegador
3. Navegue pelas páginas usando o menu

### **Opção 2: Servidor Local**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (se tiver http-server instalado)
npx http-server

# PHP
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

## 📱 **Páginas Disponíveis**

### 🏠 **Home (index.html)**
- Slider automático com 3 slides
- Cards de acesso rápido
- Estatísticas animadas
- Integração com Spotify
- CTA para aprendizado de inglês

### 📚 **Informações (informacoes.html)**
- Linha do tempo interativa da história
- Benefícios físicos, mentais e sociais
- Curiosidades sobre o voleibol
- Termos bilíngues (PT/EN)

### 🏐 **Treinamento (treinamento.html)**
- Seleção de nível (iniciante, intermediário, avançado)
- Programas personalizados por nível
- Técnicas detalhadas com exercícios
- Benefícios do treinamento

### ⚖️ **Divisão de Times (times.html)**
- Cadastro de jogadores
- Algoritmo de divisão automática
- Sistema de rating por habilidade
- Resultados de jogos
- Interface intuitiva

### 🌍 **Aprender Inglês (ingles.html)**
- Vocabulário técnico do voleibol
- Pronúncia com Web Speech API
- Quiz gamificado
- Sistema de progresso
- Conquistas e badges

## 🎨 **Design System**

### **Cores Principais**
```css
--primary-red: #dc2626
--primary-red-dark: #b91c1c
--gold: #fbbf24
--black: #1a1a1a
--white: #ffffff
```

### **Tipografia**
- **Fonte**: Inter (Google Fonts)
- **Hierarquia**: H1 (3.5rem) → H6 (0.875rem)

### **Componentes**
- Cards com hover effects
- Botões com estados interativos
- Formulários com validação
- Modais responsivos
- Navegação mobile-first

## 📱 **Responsividade**

### **Breakpoints**
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### **Recursos Mobile**
- Menu hambúrguer
- Touch/swipe no slider
- Formulários otimizados
- Botões com tamanho adequado

## 🔧 **Funcionalidades JavaScript**

### **script.js (Principal)**
- Slider automático com controles
- Navegação suave
- Menu mobile
- Animações on scroll
- Efeitos parallax
- Keyboard navigation
- Touch/swipe support

### **pages.js (Páginas Específicas)**
- Timeline interativa
- Sistema de treinamento
- Quiz de regras
- Divisão de times
- Aprendizado de inglês

## 🎯 **Recursos Interativos**

### **Slider Principal**
- Auto-play a cada 5 segundos
- Indicadores clicáveis
- Pause no hover
- Navegação por teclado (setas)
- Suporte a touch/swipe

### **Timeline**
- Animações on scroll
- Interação por clique
- Design responsivo
- Animações suaves

### **Divisão de Times**
- Algoritmo inteligente
- Sistema de rating
- Interface drag-and-drop
- Resultados de jogos
- Persistência local

### **Quiz de Inglês**
- Sistema de pontuação
- Conquistas
- Pronúncia integrada
- Progressão por níveis

## 🎨 **Animações**

### **CSS Animations**
- Fade in/out
- Slide transitions
- Hover effects
- Loading states

### **JavaScript Animations**
- Scroll-triggered animations
- Counter animations
- Smooth scrolling
- Parallax effects

## 🔧 **Customização**

### **Cores**
Edite as variáveis CSS em `colors.css`:
```css
:root {
  --primary-red: #dc2626;
  --primary-red-dark: #b91c1c;
  --gold: #fbbf24;
  --black: #1a1a1a;
  /* ... outras variáveis */
}
```

### **Conteúdo**
- Textos: Edite diretamente nos arquivos HTML
- Imagens: Substitua as URLs do Unsplash
- Dados: Modifique os arrays JavaScript

### **Funcionalidades**
- Adicione novas páginas seguindo o padrão
- Estenda o sistema de quiz
- Implemente novos algoritmos

## 📊 **Performance**

### **Otimizações**
- CSS minificado
- JavaScript otimizado
- Imagens responsivas
- Lazy loading
- Debounced scroll events

### **Compatibilidade**
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🚀 **Deploy**

### **GitHub Pages**
1. Faça upload dos arquivos para um repositório
2. Ative GitHub Pages nas configurações
3. Acesse via `https://seuusuario.github.io/repositorio`

### **Netlify**
1. Arraste a pasta do projeto para netlify.com/drop
2. Configure o domínio personalizado (opcional)

### **Vercel**
1. Conecte o repositório GitHub
2. Deploy automático

## 🐛 **Resolução de Problemas**

### **Imagens não carregam**
- Verifique se as URLs do Unsplash estão corretas
- Teste em servidor local (não file://)

### **Animações não funcionam**
- Verifique se JavaScript está habilitado
- Confirme que não há erros no console

### **Mobile não responsivo**
- Verifique viewport meta tag
- Teste em diferentes dispositivos

## 🤝 **Contribuição**

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 **Licença**

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 **Suporte**

- **Email**: clebernobia@gmail.com
- **Issues**: Use a aba Issues do GitHub
- **Documentação**: Este README

---

**N&S Família Voleibol** - Desenvolvido com ❤️ em HTML, CSS e JavaScript puro! 🏐✨
