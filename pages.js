// Pages Specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializePageAnimations();
    initializeTimeline();
    initializeTrainingPage();
    initializeQuiz();
});

// Initialize page animations
function initializePageAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .benefit-card, .curiosity-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Timeline functionality
function initializeTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Add click events to timeline items for mobile interaction
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            const content = this.querySelector('.timeline-content');
            const isActive = content.classList.contains('active');
            
            // Remove active class from all items
            timelineItems.forEach(i => {
                i.querySelector('.timeline-content').classList.remove('active');
            });
            
            // Add active class to clicked item if it wasn't already active
            if (!isActive) {
                content.classList.add('active');
            }
        });
    });
}

// Training page functionality
function initializeTrainingPage() {
    const levelButtons = document.querySelectorAll('.level-btn');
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
    };
    
    levelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const level = this.dataset.level;
            
            // Update active button
            levelButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update training program
            updateTrainingProgram(trainingPrograms[level]);
        });
    });
    
    // Initialize with beginner level
    if (levelButtons.length > 0) {
        levelButtons[0].click();
    }
}

function updateTrainingProgram(program) {
    const programHeader = document.querySelector('.program-header');
    const workoutsGrid = document.querySelector('.workouts-grid');
    
    if (programHeader) {
        programHeader.innerHTML = `
            <h3 class="program-title">${program.title}</h3>
            <p class="program-description">${program.description}</p>
            <div class="program-duration">
                <i class="fas fa-clock"></i>
                <span>${program.duration}</span>
            </div>
        `;
    }
    
    if (workoutsGrid) {
        workoutsGrid.innerHTML = program.workouts.map(workout => `
            <div class="workout-card">
                <div class="workout-header">
                    <h4 class="workout-day">${workout.day}</h4>
                    <span class="workout-duration">${workout.duration}</span>
                </div>
                <div class="workout-focus">Foco: ${workout.focus}</div>
                <ul class="workout-exercises">
                    ${workout.exercises.map(exercise => `<li>${exercise}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }
}

// Quiz functionality for rules page
function initializeQuiz() {
    const quizQuestions = [
        {
            question: 'Jogador A faz um saque que toca a rede e cai na quadra adversária. O que acontece?',
            options: ['Ponto para o time A', 'Ponto para o time B', 'Saque repetido'],
            correct: 0,
            explanation: 'Quando o saque toca a rede e entra na quadra adversária, o ponto é válido para o time que sacou.'
        },
        {
            question: 'Durante um ataque, o jogador toca a rede com a mão. Qual a penalidade?',
            options: ['Ponto para o adversário', 'Ataque válido', 'Jogada repetida'],
            correct: 0,
            explanation: 'Tocar a rede durante a ação de jogo (ataque, bloqueio, defesa) resulta em ponto para o adversário.'
        },
        {
            question: 'Um jogador da linha de ataque faz um ataque atrás da linha de 3m. É válido?',
            options: ['Sim, é válido', 'Não, é falta', 'Depende da altura'],
            correct: 0,
            explanation: 'Jogadores da linha de ataque podem atacar atrás da linha de 3m, mas não podem saltar antes dela.'
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = null;
    let showResult = false;
    
    function updateQuizDisplay() {
        const questionElement = document.querySelector('.quiz-question');
        const optionsContainer = document.querySelector('.quiz-options');
        const resultContainer = document.querySelector('.quiz-result');
        const scoreElement = document.querySelector('.quiz-score');
        const nextButton = document.querySelector('.quiz-next');
        
        if (!questionElement || currentQuestion >= quizQuestions.length) return;
        
        const question = quizQuestions[currentQuestion];
        
        questionElement.textContent = question.question;
        
        if (optionsContainer) {
            optionsContainer.innerHTML = question.options.map((option, index) => `
                <button class="quiz-option ${showResult ? (index === question.correct ? 'correct' : (selectedAnswer === index ? 'incorrect' : '')) : ''}" 
                        data-index="${index}" 
                        ${showResult ? 'disabled' : ''}>
                    <div class="option-indicator">
                        ${showResult && index === question.correct ? '✓' : ''}
                        ${showResult && selectedAnswer === index && index !== question.correct ? '✗' : ''}
                    </div>
                    <span>${option}</span>
                </button>
            `).join('');
            
            // Add click events to options
            optionsContainer.querySelectorAll('.quiz-option').forEach(option => {
                option.addEventListener('click', () => selectAnswer(parseInt(option.dataset.index)));
            });
        }
        
        if (resultContainer) {
            if (showResult) {
                resultContainer.innerHTML = `
                    <div class="result-message ${selectedAnswer === question.correct ? 'correct' : 'incorrect'}">
                        <h4>${selectedAnswer === question.correct ? 'Correto! 🎉' : 'Incorreto 😔'}</h4>
                        <p>${question.explanation}</p>
                    </div>
                `;
                resultContainer.style.display = 'block';
            } else {
                resultContainer.style.display = 'none';
            }
        }
        
        if (scoreElement) {
            scoreElement.textContent = `Pontuação: ${score}/${quizQuestions.length}`;
        }
        
        if (nextButton) {
            nextButton.disabled = !showResult;
            if (currentQuestion === quizQuestions.length - 1) {
                nextButton.textContent = 'Finalizar';
                nextButton.addEventListener('click', finishQuiz);
            } else {
                nextButton.textContent = 'Próxima';
                nextButton.addEventListener('click', nextQuestion);
            }
        }
    }
    
    function selectAnswer(answerIndex) {
        if (showResult) return;
        
        selectedAnswer = answerIndex;
        showResult = true;
        
        if (answerIndex === quizQuestions[currentQuestion].correct) {
            score++;
        }
        
        updateQuizDisplay();
    }
    
    function nextQuestion() {
        currentQuestion++;
        selectedAnswer = null;
        showResult = false;
        updateQuizDisplay();
    }
    
    function finishQuiz() {
        const quizContainer = document.querySelector('.quiz-container');
        if (quizContainer) {
            quizContainer.innerHTML = `
                <div class="quiz-complete">
                    <h3>Parabéns! 🎉</h3>
                    <p>Você completou o simulador de regras!</p>
                    <div class="final-score">Pontuação Final: ${score}/${quizQuestions.length}</div>
                    <button class="btn-primary" onclick="location.reload()">Tentar Novamente</button>
                </div>
            `;
        }
    }
    
    // Initialize quiz if elements exist
    if (document.querySelector('.quiz-question')) {
        updateQuizDisplay();
    }
}

// Team Division App functionality
function initializeTeamDivision() {
    let players = [];
    let teams = [];
    
    const addPlayerForm = document.getElementById('add-player-form');
    const playersList = document.getElementById('players-list');
    const teamsContainer = document.getElementById('teams-container');
    
    if (addPlayerForm) {
        addPlayerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const player = {
                id: Date.now().toString(),
                name: formData.get('name'),
                gender: formData.get('gender'),
                skillLevel: formData.get('skillLevel'),
                experience: parseInt(formData.get('experience')),
                position: formData.get('position') || null
            };
            
            player.rating = calculatePlayerRating(player);
            players.push(player);
            
            updatePlayersList();
            this.reset();
            
            // Close modal if exists
            const modal = document.querySelector('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    function calculatePlayerRating(player) {
        const skillPoints = { iniciante: 3, intermediario: 6, avancado: 9 };
        const baseRating = skillPoints[player.skillLevel] || 3;
        const experienceBonus = Math.min(player.experience * 0.5, 2);
        return Math.min(Math.round(baseRating + experienceBonus), 10);
    }
    
    function updatePlayersList() {
        if (!playersList) return;
        
        playersList.innerHTML = players.map(player => `
            <div class="player-item">
                <div class="player-info">
                    <h4>${player.name}</h4>
                    <div class="player-details">
                        <span class="skill-level ${player.skillLevel}">${player.skillLevel}</span>
                        <span class="rating">${player.rating}/10</span>
                        ${player.position ? `<span class="position">${player.position}</span>` : ''}
                    </div>
                </div>
                <div class="player-actions">
                    <button onclick="editPlayer('${player.id}')" class="btn-edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="removePlayer('${player.id}')" class="btn-delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        // Update divide teams button
        const divideButton = document.getElementById('divide-teams-btn');
        if (divideButton) {
            divideButton.disabled = players.length < 4;
        }
    }
    
    function divideTeams() {
        if (players.length < 4) {
            alert('É necessário pelo menos 4 jogadores para formar 2 times');
            return;
        }
        
        // Simple division algorithm
        const sortedPlayers = [...players].sort((a, b) => b.rating - a.rating);
        const team1 = [];
        const team2 = [];
        
        sortedPlayers.forEach((player, index) => {
            if (index % 2 === 0) {
                team1.push(player);
            } else {
                team2.push(player);
            }
        });
        
        teams = [
            { id: '1', name: 'Time A', players: team1, averageRating: calculateAverageRating(team1), color: 'blue' },
            { id: '2', name: 'Time B', players: team2, averageRating: calculateAverageRating(team2), color: 'red' }
        ];
        
        displayTeams();
    }
    
    function calculateAverageRating(playerList) {
        const total = playerList.reduce((sum, player) => sum + player.rating, 0);
        return (total / playerList.length).toFixed(1);
    }
    
    function displayTeams() {
        if (!teamsContainer) return;
        
        teamsContainer.innerHTML = teams.map(team => `
            <div class="team-card ${team.color}">
                <div class="team-header">
                    <h3>${team.name}</h3>
                    <div class="team-rating">
                        <i class="fas fa-star"></i>
                        <span>${team.averageRating}/10</span>
                    </div>
                </div>
                <div class="team-players">
                    ${team.players.map(player => `
                        <div class="team-player">
                            <div class="player-avatar">
                                ${player.name.charAt(0)}
                            </div>
                            <div class="player-details">
                                <div class="player-name">${player.name}</div>
                                <div class="player-skill">${player.skillLevel} • ${player.rating}/10</div>
                            </div>
                            ${player.position ? `<div class="player-position">${getPositionIcon(player.position)}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                <div class="team-stats">
                    <div class="stat">
                        <span class="stat-label">Jogadores:</span>
                        <span class="stat-value">${team.players.length}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">Rating Médio:</span>
                        <span class="stat-value">${team.averageRating}</span>
                    </div>
                </div>
            </div>
        `).join('');
        
        teamsContainer.style.display = 'block';
    }
    
    function getPositionIcon(position) {
        const icons = {
            levantador: '🎯',
            atacante: '⚡',
            central: '🛡️',
            oposto: '💥',
            libero: '🏃'
        };
        return icons[position] || '🏐';
    }
    
    // Global functions for team division
    window.editPlayer = function(playerId) {
        // Implementation for editing player
        console.log('Edit player:', playerId);
    };
    
    window.removePlayer = function(playerId) {
        players = players.filter(p => p.id !== playerId);
        updatePlayersList();
    };
    
    window.divideTeams = divideTeams;
    
    // Initialize
    updatePlayersList();
}

// English Learning App functionality
function initializeEnglishLearning() {
    const vocabularyData = {
        iniciante: [
            {
                title: 'Termos Básicos',
                words: [
                    { pt: 'Bola', en: 'Ball', pronunciation: '/bɔːl/', example: 'The ball is round.' },
                    { pt: 'Rede', en: 'Net', pronunciation: '/net/', example: 'The net is high.' },
                    { pt: 'Quadra', en: 'Court', pronunciation: '/kɔːrt/', example: 'The court is big.' },
                    { pt: 'Time', en: 'Team', pronunciation: '/tiːm/', example: 'Our team is strong.' },
                    { pt: 'Jogador', en: 'Player', pronunciation: '/ˈpleɪər/', example: 'He is a good player.' }
                ]
            }
        ],
        intermediario: [
            {
                title: 'Técnicas Avançadas',
                words: [
                    { pt: 'Saque', en: 'Serve', pronunciation: '/sɜːrv/', example: 'His serve is powerful.' },
                    { pt: 'Passe', en: 'Pass', pronunciation: '/pæs/', example: 'Good pass!' },
                    { pt: 'Levantamento', en: 'Set', pronunciation: '/set/', example: 'Perfect set!' },
                    { pt: 'Bloqueio', en: 'Block', pronunciation: '/blɒk/', example: 'Great block!' },
                    { pt: 'Defesa', en: 'Dig', pronunciation: '/dɪɡ/', example: 'Nice dig!' }
                ]
            }
        ],
        avancado: [
            {
                title: 'Terminologia Profissional',
                words: [
                    { pt: 'Rally', en: 'Rally', pronunciation: '/ˈræli/', example: 'What a long rally!' },
                    { pt: 'Ace', en: 'Ace', pronunciation: '/eɪs/', example: 'That was an ace serve!' },
                    { pt: 'Spike', en: 'Spike', pronunciation: '/spaɪk/', example: 'Powerful spike!' },
                    { pt: 'Dink', en: 'Dink', pronunciation: '/dɪŋk/', example: 'Smart dink shot!' },
                    { pt: 'Side-out', en: 'Side-out', pronunciation: '/ˈsaɪd aʊt/', example: 'Side-out to us!' }
                ]
            }
        ]
    };
    
    let currentLevel = 'iniciante';
    let currentLesson = 0;
    let score = 0;
    let streak = 0;
    
    function updateEnglishLearningDisplay() {
        const levelButtons = document.querySelectorAll('.level-btn');
        const lessonContent = document.querySelector('.lesson-content');
        const progressStats = document.querySelector('.progress-stats');
        
        // Update level buttons
        levelButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.level === currentLevel);
        });
        
        // Update lesson content
        const lessons = vocabularyData[currentLevel];
        if (lessons && lessons[currentLesson] && lessonContent) {
            const lesson = lessons[currentLesson];
            
            lessonContent.innerHTML = `
                <h2>${lesson.title}</h2>
                <div class="vocabulary-grid">
                    ${lesson.words.map(word => `
                        <div class="vocabulary-card">
                            <div class="word-header">
                                <h3>${word.pt}</h3>
                                <button onclick="speakWord('${word.en}')" class="speak-btn">
                                    <i class="fas fa-volume-up"></i>
                                </button>
                            </div>
                            <div class="word-english">${word.en}</div>
                            <div class="word-pronunciation">${word.pronunciation}</div>
                            <div class="word-example">"${word.example}"</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        // Update progress stats
        if (progressStats) {
            progressStats.innerHTML = `
                <div class="stat">
                    <span class="stat-label">Pontuação:</span>
                    <span class="stat-value">${score}</span>
                </div>
                <div class="stat">
                    <span class="stat-label">Sequência:</span>
                    <span class="stat-value">${streak}</span>
                </div>
                <div class="stat">
                    <span class="stat-label">Nível:</span>
                    <span class="stat-value">${currentLevel}</span>
                </div>
            `;
        }
    }
    
    function speakWord(word) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-US';
            speechSynthesis.speak(utterance);
        }
    }
    
    // Global functions
    window.speakWord = speakWord;
    window.changeLevel = function(level) {
        currentLevel = level;
        currentLesson = 0;
        updateEnglishLearningDisplay();
    };
    
    // Initialize
    updateEnglishLearningDisplay();
}

// Initialize specific page functionality based on current page
const currentPage = window.location.pathname.split('/').pop().split('.')[0];

switch (currentPage) {
    case 'treinamento':
        initializeTrainingPage();
        break;
    case 'regras':
        initializeQuiz();
        break;
    case 'times':
        initializeTeamDivision();
        break;
    case 'ingles':
        initializeEnglishLearning();
        break;
}
