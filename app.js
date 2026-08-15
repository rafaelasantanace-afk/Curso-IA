// App.js - Lógica Interativa do Website CãoSábio

document.addEventListener('DOMContentLoaded', () => {
    // Estado dos filtros do catálogo
    const filterState = {
        search: '',
        size: 'todos',
        energy: 'todos',
        ease: 'todos'
    };

    // Estado do Quiz Interativo
    const quizState = {
        currentStep: 0,
        answers: {}
    };

    // Inicializar componentes
    initNavbar();
    renderBreedsGrid();
    setupFilterEvents();
    renderTemperaments();
    renderLifeStages();
    renderTechniques();
    renderCommands();
    initQuiz();
    renderFAQ();
    setupModalEvents();
});

/* ==========================================
   1. NAVBAR & MENU MOBILE
   ========================================== */
function initNavbar() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Active Link on Scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* ==========================================
   2. CATÁLOGO DE RAÇAS & FILTROS
   ========================================== */
function renderBreedsGrid() {
    const breedsGrid = document.getElementById('breedsGrid');
    const breedCount = document.getElementById('breedCount');
    if (!breedsGrid) return;

    const filteredBreeds = BREEDS_DATA.filter(breed => {
        // Search Filter
        const matchesSearch = breed.name.toLowerCase().includes(filterState.search.toLowerCase()) ||
            breed.description.toLowerCase().includes(filterState.search.toLowerCase());

        // Size Filter
        const matchesSize = filterState.size === 'todos' || breed.size === filterState.size;

        // Energy Filter
        const matchesEnergy = filterState.energy === 'todos' || breed.energy === filterState.energy;

        // Ease Filter
        const matchesEase = filterState.ease === 'todos' || breed.ease === filterState.ease;

        return matchesSearch && matchesSize && matchesEnergy && matchesEase;
    });

    if (breedCount) {
        breedCount.textContent = filteredBreeds.length;
    }

    if (filteredBreeds.length === 0) {
        breedsGrid.innerHTML = `
      <div class="no-results">
        <span style="font-size: 3rem;">🐕🔍</span>
        <h3 style="margin: 1rem 0 0.5rem; font-size: 1.3rem;">Nenhuma raça encontrada</h3>
        <p style="color: var(--text-muted);">Tente ajustar os filtros ou buscar por outro termo.</p>
      </div>
    `;
        return;
    }

    breedsGrid.innerHTML = filteredBreeds.map(breed => `
    <article class="breed-card">
      <div class="breed-img-box">
        <img src="${breed.image}" alt="${breed.name}" class="breed-img" loading="lazy">
        <span class="breed-size-badge">${breed.sizeLabel}</span>
      </div>
      <div class="breed-content">
        <h3 class="breed-title">${breed.name}</h3>
        <div class="breed-tags">
          <span class="breed-tag tag-energy">⚡ ${breed.energyLabel}</span>
          <span class="breed-tag tag-ease">🎯 ${breed.easeLabel}</span>
        </div>
        <p class="breed-description">${breed.description}</p>
        <button class="breed-btn" onclick="openBreedModal('${breed.id}')">
          Guia Completo & Dicas <span>→</span>
        </button>
      </div>
    </article>
  `).join('');
}

function setupFilterEvents() {
    const breedSearch = document.getElementById('breedSearch');
    if (breedSearch) {
        breedSearch.addEventListener('input', (e) => {
            filterState.search = e.target.value;
            renderBreedsGrid();
        });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-filter-type');
            const val = btn.getAttribute('data-value');

            // Set active button in group
            const groupBtns = btn.parentElement.querySelectorAll('.filter-btn');
            groupBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update state
            filterState[type] = val;
            renderBreedsGrid();
        });
    });
}

/* ==========================================
   3. MODAL DE DETALHES DA RAÇA
   ========================================== */
function setupModalEvents() {
    const breedModal = document.getElementById('breedModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    if (modalCloseBtn && breedModal) {
        modalCloseBtn.addEventListener('click', closeBreedModal);
        breedModal.addEventListener('click', (e) => {
            if (e.target === breedModal) closeBreedModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeBreedModal();
    });
}

window.openBreedModal = function (breedId) {
    const breed = BREEDS_DATA.find(b => b.id === breedId);
    const breedModal = document.getElementById('breedModal');
    const modalBody = document.getElementById('modalBody');

    if (!breed || !breedModal || !modalBody) return;

    modalBody.innerHTML = `
    <div class="modal-header-banner">
      <img src="${breed.image}" alt="${breed.name}" class="modal-header-img">
      <div class="modal-header-overlay">
        <div class="modal-header-info">
          <h2>${breed.name}</h2>
          <p>${breed.sizeLabel} • ${breed.energyLabel}</p>
        </div>
      </div>
    </div>
    
    <div class="modal-body-padding">
      <div class="modal-meta-row">
        <span class="modal-meta-pill">⚡ ${breed.energyLabel}</span>
        <span class="modal-meta-pill">🎯 ${breed.easeLabel}</span>
        <span class="modal-meta-pill">🏷️ ${breed.temperament.join(', ')}</span>
      </div>

      <p style="font-size: 1.05rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 1.5rem;">
        ${breed.description}
      </p>

      <h4 class="modal-section-title">💡 Método de Treino Ideal</h4>
      <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 1.25rem;">
        ${breed.method}
      </p>

      <h4 class="modal-section-title">⚠️ Alertas de Tendências Comportamentais</h4>
      <ul class="modal-alerts-list">
        ${breed.alerts.map(alert => `<li>• ${alert}</li>`).join('')}
      </ul>

      <h4 class="modal-section-title">🦴 Treinamento Específico</h4>
      <div style="background-color: var(--bg-main); padding: 1.25rem; border-radius: var(--radius-md); font-size: 0.9rem; line-height: 1.6;">
        <p style="margin-bottom: 0.5rem;"><strong>Comando Básico Prioritário:</strong> ${breed.specificTraining.basic}</p>
        <p style="margin-bottom: 0.5rem;"><strong>Treino Avançado / Desafio:</strong> ${breed.specificTraining.advanced}</p>
        <p><strong>Dica de Ouro:</strong> ${breed.specificTraining.tips}</p>
      </div>
    </div>
  `;

    breedModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

function closeBreedModal() {
    const breedModal = document.getElementById('breedModal');
    if (breedModal) {
        breedModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ==========================================
   4. TEMPERAMENTOS POR RAÇA
   ========================================== */
function renderTemperaments() {
    const temperamentsGrid = document.getElementById('temperamentsGrid');
    if (!temperamentsGrid) return;

    temperamentsGrid.innerHTML = TEMPERAMENTS_SUMMARY.map(item => `
    <div class="temperament-card">
      <div class="temperament-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <div class="temperament-breeds">Exemplos: ${item.breeds}</div>
      <p><strong>Perfil:</strong> ${item.traits}</p>
      <div class="temperament-box">
        <strong>Método de Treino:</strong> ${item.method}
      </div>
    </div>
  `).join('');
}

/* ==========================================
   5. COMPORTAMENTO POR FASE DA VIDA
   ========================================== */
let activeStageId = 'filhote';

function renderLifeStages() {
    const stagesTabs = document.getElementById('stagesTabs');
    const stageContentCard = document.getElementById('stageContentCard');

    if (!stagesTabs || !stageContentCard) return;

    // Render tabs
    stagesTabs.innerHTML = LIFE_STAGES.map(stage => `
    <button class="stage-tab-btn ${stage.id === activeStageId ? 'active' : ''}" onclick="switchLifeStage('${stage.id}')">
      <span>${stage.icon}</span>
      <span>${stage.title}</span>
    </button>
  `).join('');

    // Render Active Stage Content
    const currentStage = LIFE_STAGES.find(s => s.id === activeStageId);
    if (!currentStage) return;

    stageContentCard.innerHTML = `
    <div class="stage-media">
      <img src="${currentStage.image}" alt="${currentStage.title}">
      <span class="stage-badge-overlay">${currentStage.badge}</span>
    </div>
    <div class="stage-info">
      <h3>${currentStage.title}</h3>
      <div class="stage-phase">${currentStage.phase}</div>
      <p class="stage-summary">${currentStage.summary}</p>
      
      <div class="stage-topics">
        ${currentStage.topics.map(topic => `
          <div class="stage-topic">
            <h4>• ${topic.subtitle}</h4>
            <p>${topic.text}</p>
          </div>
        `).join('')}
      </div>

      <div class="stage-protip">
        💡 <strong>Dica de Ouro CãoSábio:</strong> ${currentStage.proTip}
      </div>
    </div>
  `;
}

window.switchLifeStage = function (stageId) {
    activeStageId = stageId;
    renderLifeStages();
};

/* ==========================================
   6. TREINAMENTOS ESPECÍFICOS & COMANDOS
   ========================================== */
function renderTechniques() {
    const techniquesGrid = document.getElementById('techniquesGrid');
    if (!techniquesGrid) return;

    techniquesGrid.innerHTML = TRAINING_TECHNIQUES.map(tech => `
    <div class="technique-card">
      <div class="technique-icon">${tech.icon}</div>
      <h3>${tech.title}</h3>
      <p>${tech.description}</p>
      <ul class="technique-points">
        ${tech.points.map(pt => `<li>${pt}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function renderCommands() {
    const commandsGrid = document.getElementById('commandsGrid');
    if (!commandsGrid) return;

    commandsGrid.innerHTML = BASIC_COMMANDS.map(cmd => `
    <div class="command-card">
      <h4>${cmd.name}</h4>
      <p>${cmd.steps}</p>
    </div>
  `).join('');
}

/* ==========================================
   7. QUIZ INTERATIVO
   ========================================== */
function initQuiz() {
    renderQuizStep();
}

function renderQuizStep() {
    const quizBody = document.getElementById('quizBody');
    if (!quizBody) return;

    if (quizState.currentStep >= QUIZ_QUESTIONS.length) {
        renderQuizResult();
        return;
    }

    const currentQ = QUIZ_QUESTIONS[quizState.currentStep];
    const progressPercent = ((quizState.currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

    quizBody.innerHTML = `
    <div class="quiz-step-container">
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: ${progressPercent}%;"></div>
      </div>
      <div style="font-size: 0.85rem; color: rgba(255,255,255,0.7); margin-bottom: 0.5rem;">
        Pergunta ${quizState.currentStep + 1} de ${QUIZ_QUESTIONS.length}
      </div>
      <h3 class="quiz-question-title">${currentQ.question}</h3>
      
      <div class="quiz-options-list">
        ${currentQ.options.map(opt => `
          <button class="quiz-option-btn" onclick="selectQuizAnswer(${currentQ.id}, '${opt.val}')">
            <span>${opt.label}</span>
            <span>➔</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

window.selectQuizAnswer = function (questionId, value) {
    quizState.answers[questionId] = value;
    quizState.currentStep++;
    renderQuizStep();
};

function renderQuizResult() {
    const quizBody = document.getElementById('quizBody');
    if (!quizBody) return;

    // Gerar recomendação com base nas respostas
    const ageAns = quizState.answers[1];
    const energyAns = quizState.answers[2];
    const challengeAns = quizState.answers[3];

    let profileTitle = 'Plano de Adestramento Positivo Personalizado';
    let advice = '';

    if (ageAns === 'filhote') {
        advice += '<strong>Foco Principal:</strong> Foco total na janela de socialização antes dos 6 meses, desfralde no tapete higiênico e redirecionamento das mordidas de dentição. ';
    } else if (ageAns === 'juvenil') {
        advice += '<strong>Foco Principal:</strong> Gasto diário de energia física e mental! Seu cão está na adolescência canina, então estabeleça limites com paciência e reforço positivo. ';
    } else if (ageAns === 'idoso') {
        advice += '<strong>Foco Principal:</strong> Exercícios de baixo impacto articular, estímulo mental através de brinquedos de lambedura (Lick mats) e paciência dobrada. ';
    } else {
        advice += '<strong>Foco Principal:</strong> Consolidação de comandos avançados, enriquecimento ambiental diário e manutenção do vínculo positivo. ';
    }

    if (challengeAns === 'desfralde') {
        advice += '<br><br><strong>Recomendação Prática:</strong> Leve o cão ao banheiro de 15 a 30 minutos após comer e recompense com petiscos super gostosos exatamente no instante que fizer certo.';
    } else if (challengeAns === 'guia') {
        advice += '<br><br><strong>Recomendação Prática:</strong> Treine a caminhada sem puxar dentro de casa primeiro, premiando o cão por olhar para você sempre que a guia ficar frouxa.';
    } else if (challengeAns === 'ansiedade') {
        advice += '<br><br><strong>Recomendação Prática:</strong> Deixe brinquedos recheados com comida congelada quando for sair e evite despedidas emocionadas ao sair ou voltar.';
    } else {
        advice += '<br><br><strong>Recomendação Prática:</strong> Inicie o Clicker Training para ensinar truques desafiadores como buscar brinquedos pelo nome e percursos de agilidade.';
    }

    quizBody.innerHTML = `
    <div class="quiz-step-container quiz-result-card">
      <div class="quiz-result-icon">🎉</div>
      <h3>${profileTitle}</h3>
      
      <div class="quiz-result-box">
        <p>${advice}</p>
      </div>

      <button class="btn btn-primary" onclick="restartQuiz()">Fazer o Quiz Novamente ↺</button>
    </div>
  `;
}

window.restartQuiz = function () {
    quizState.currentStep = 0;
    quizState.answers = {};
    renderQuizStep();
};

/* ==========================================
   8. PERGUNTAS FREQUENTES (FAQ)
   ========================================== */
function renderFAQ() {
    const faqAccordion = document.getElementById('faqAccordion');
    if (!faqAccordion) return;

    faqAccordion.innerHTML = FAQ_DATA.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}" id="faq-${idx}">
      <button class="faq-button" onclick="toggleFAQ(${idx})">
        <span>${item.question}</span>
        <span class="faq-icon">▼</span>
      </button>
      <div class="faq-answer">
        <p>${item.answer}</p>
      </div>
    </div>
  `).join('');
}

window.toggleFAQ = function (idx) {
    const targetItem = document.getElementById(`faq-${idx}`);
    if (!targetItem) return;

    const isOpen = targetItem.classList.contains('open');

    // Fechar todos
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
    });

    // Se não estava aberto, abrir este
    if (!isOpen) {
        targetItem.classList.add('open');
    }
};

/* ==========================================
   9. FORMULÁRIO DE CONTATO
   ========================================== */
window.showFormSuccess = function () {
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccessMessage');
    if (form && successMsg) {
        form.reset();
        successMsg.classList.remove('hidden');
        setTimeout(() => {
            successMsg.classList.add('hidden');
        }, 5000);
    }
};
