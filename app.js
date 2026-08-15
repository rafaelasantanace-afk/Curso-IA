// App.js - Lógica Interativa do Website CãoSábio (Versão com Temperamentos & Créditos)

// ESTADO GLOBAL DOS FILTROS E QUIZ
const filterState = {
  search: '',
  size: 'todos',
  energy: 'todos',
  ease: 'todos'
};

const quizState = {
  currentStep: 0,
  answers: {}
};

let activeCommandLevel = 'todos';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderTrainingTypes();
  renderBreedsGrid();
  setupFilterEvents();
  renderTemperaments();
  renderLifeStages();
  renderCommands('todos');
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
   2. TIPOS & METODOLOGIAS DE ADESTRAMENTO
   ========================================== */
function renderTrainingTypes() {
  const methodsGrid = document.getElementById('methodsGrid');
  if (!methodsGrid || typeof TRAINING_TYPES === 'undefined') return;

  methodsGrid.innerHTML = TRAINING_TYPES.map(type => `
    <div class="method-card">
      <div class="method-header">
        <div class="method-icon">${type.icon}</div>
        <div class="method-title-box">
          <h3>${type.name}</h3>
          <span class="method-badge ${type.tagColor}">${type.badge}</span>
        </div>
      </div>

      <p class="method-desc">${type.description}</p>

      <div class="method-pros-cons">
        <h4>✅ Principais Benefícios:</h4>
        <ul>
          ${type.pros.map(p => `<li>• ${p}</li>`).join('')}
        </ul>
        <h4 style="color: var(--primary-dark); margin-top: 0.5rem;">⚠️ Cuidados & Atenção:</h4>
        <ul>
          ${type.cons.map(c => `<li>• ${c}</li>`).join('')}
        </ul>
      </div>

      <div class="method-best-for">
        <strong>🎯 Para quem é indicado:</strong> ${type.bestFor}
      </div>
    </div>
  `).join('');
}

/* ==========================================
   3. CATÁLOGO DE RAÇAS, FILTROS & TEMPERAMENTOS
   ========================================== */
function renderBreedsGrid() {
  const breedsGrid = document.getElementById('breedsGrid');
  const breedCount = document.getElementById('breedCount');
  if (!breedsGrid || typeof BREEDS_DATA === 'undefined') return;

  const filteredBreeds = BREEDS_DATA.filter(breed => {
    const searchLower = filterState.search.toLowerCase();
    const tempString = breed.temperament ? breed.temperament.join(' ').toLowerCase() : '';

    const matchesSearch = breed.name.toLowerCase().includes(searchLower) ||
      breed.description.toLowerCase().includes(searchLower) ||
      tempString.includes(searchLower) ||
      (breed.recommendedMethod && breed.recommendedMethod.toLowerCase().includes(searchLower));

    const matchesSize = filterState.size === 'todos' || breed.size === filterState.size;
    const matchesEnergy = filterState.energy === 'todos' || breed.energy === filterState.energy;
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

        <div class="breed-temperament-row">
          <strong>🎭 Temperamento:</strong> ${breed.temperament ? breed.temperament.join(' • ') : 'Dócil e Leal'}
        </div>

        <div class="breed-method-pill">
          💡 Método Ideal: ${breed.recommendedMethod || 'Positivo'}
        </div>
        <p class="breed-description">${breed.description}</p>
        <button class="breed-btn" onclick="openBreedModal('${breed.id}')">
          Guia Completo & Temperamentos <span>→</span>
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

      const groupBtns = btn.parentElement.querySelectorAll('.filter-btn');
      groupBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterState[type] = val;
      renderBreedsGrid();
    });
  });
}

/* ==========================================
   4. MODAL DE DETALHES DA RAÇA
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
        <span class="modal-meta-pill">🎓 Método: ${breed.recommendedMethod || 'Positivo'}</span>
      </div>

      <h4 class="modal-section-title">🎭 Temperamento & Traços de Personalidade</h4>
      <div class="modal-temperament-tags">
        ${breed.temperament ? breed.temperament.map(t => `<span class="temperament-pill">✨ ${t}</span>`).join('') : '<span class="temperament-pill">✨ Dócil</span>'}
      </div>

      <p style="font-size: 1.05rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 1.5rem;">
        ${breed.description}
      </p>

      <h4 class="modal-section-title">💡 Método de Treino Recomendado</h4>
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
   5. TEMPERAMENTOS POR RAÇA
   ========================================== */
function renderTemperaments() {
  const temperamentsGrid = document.getElementById('temperamentsGrid');
  if (!temperamentsGrid || typeof TEMPERAMENTS_SUMMARY === 'undefined') return;

  temperamentsGrid.innerHTML = TEMPERAMENTS_SUMMARY.map(item => `
    <div class="temperament-card">
      <div class="temperament-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <div class="temperament-breeds">Exemplos: ${item.breeds}</div>
      <p><strong>Perfil:</strong> ${item.traits}</p>
      <div class="temperament-box">
        <strong>Método Recomendado:</strong> ${item.method}
      </div>
    </div>
  `).join('');
}

/* ==========================================
   6. COMPORTAMENTO POR FASE DA VIDA
   ========================================== */
let activeStageId = 'filhote';

function renderLifeStages() {
  const stagesTabs = document.getElementById('stagesTabs');
  const stageContentCard = document.getElementById('stageContentCard');

  if (!stagesTabs || !stageContentCard || typeof LIFE_STAGES === 'undefined') return;

  stagesTabs.innerHTML = LIFE_STAGES.map(stage => `
    <button class="stage-tab-btn ${stage.id === activeStageId ? 'active' : ''}" onclick="switchLifeStage('${stage.id}')">
      <span>${stage.icon}</span>
      <span>${stage.title}</span>
    </button>
  `).join('');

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
   7. COMANDOS POR NÍVEIS (30 COMANDOS)
   ========================================== */
function renderCommands(levelFilter = 'todos') {
  activeCommandLevel = levelFilter;
  const commandsGrid = document.getElementById('commandsGrid');
  if (!commandsGrid || typeof COMMANDS_BY_LEVEL === 'undefined') return;

  const filteredCommands = COMMANDS_BY_LEVEL.filter(cmd => {
    return levelFilter === 'todos' || cmd.level === levelFilter;
  });

  commandsGrid.innerHTML = filteredCommands.map(cmd => `
    <div class="command-card-rich">
      <div class="command-header-row">
        <span class="command-icon-large">${cmd.icon}</span>
        <span class="badge-level ${cmd.levelBadgeClass}">${cmd.levelLabel}</span>
      </div>
      <h4>${cmd.name}</h4>
      <p class="command-intro">${cmd.description}</p>
      
      <div class="command-steps-box">
        <strong>📋 Passo a Passo de Treino:</strong>
        <p style="white-space: pre-line; line-height: 1.5; margin-top: 0.3rem;">${cmd.steps}</p>
      </div>

      <div class="command-tip-box">
        💡 <strong>Recompensa & Dica de Ouro:</strong> ${cmd.rewardTip}
      </div>
    </div>
  `).join('');
}

window.filterCommands = function (level) {
  const btns = document.querySelectorAll('.command-level-btn');
  btns.forEach(btn => btn.classList.remove('active'));

  const activeBtn = Array.from(btns).find(btn => btn.getAttribute('onclick').includes(`'${level}'`));
  if (activeBtn) activeBtn.classList.add('active');

  renderCommands(level);
};

/* ==========================================
   8. QUIZ INTERATIVO
   ========================================== */
function initQuiz() {
  renderQuizStep();
}

function renderQuizStep() {
  const quizBody = document.getElementById('quizBody');
  if (!quizBody || typeof QUIZ_QUESTIONS === 'undefined') return;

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

  const methodPreference = quizState.answers[3];

  let methodTitle = 'Adestramento Positivo (Reforço Positivo)';
  let advice = '';

  if (methodPreference === 'balanceado') {
    methodTitle = 'Adestramento Balanceado (Balanced Training)';
    advice = '<strong>Método Recomendado:</strong> Seu perfil indica o uso do Adestramento Balanceado. Utilize recompensas de valor para motivar o cão nos comandos de obediência, acompanhadas de limites claros e marcadores vocais de correção neutra para prevenir condutas indesejadas.';
  } else if (methodPreference === 'comportamental') {
    methodTitle = 'Adestramento Científico / Comportamental (Clicker Training)';
    advice = '<strong>Método Recomendado:</strong> Seu cão se beneficiará imensamente do Clicker Training e técnicas de descondicionamento! Use o marcador sonoro para marcar momentos exatos de calma e autocontrole diante de estímulos.';
  } else if (methodPreference === 'esportivo') {
    methodTitle = 'Treinamento Esportivo & Trabalho (Agility / Faro)';
    advice = '<strong>Método Recomendado:</strong> O perfil do seu pet pede gasto de energia em alto nível! Inscreva-o em treinos de Agility, percursos com obstáculos e jogos de faro (Nosework) para canalizar o instinto de trabalho.';
  } else {
    methodTitle = 'Adestramento Positivo (Reforço Positivo - R+)';
    advice = '<strong>Método Recomendado:</strong> O Adestramento 100% Positivo é a escolha ideal! Recompense os acertos com petiscos macios e carinho, criando um ambiente seguro e fortalecendo a relação sem estresse ou medo.';
  }

  quizBody.innerHTML = `
    <div class="quiz-step-container quiz-result-card">
      <div class="quiz-result-icon">🎓</div>
      <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Diagnóstico do Seu Cão</h3>
      <h4 style="color: var(--primary); font-size: 1.3rem; margin-bottom: 1.25rem;">${methodTitle}</h4>
      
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
   9. PERGUNTAS FREQUENTES (FAQ)
   ========================================== */
function renderFAQ() {
  const faqAccordion = document.getElementById('faqAccordion');
  if (!faqAccordion || typeof FAQ_DATA === 'undefined') return;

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

  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('open');
  });

  if (!isOpen) {
    targetItem.classList.add('open');
  }
};

/* ==========================================
   10. FORMULÁRIO DE CONTATO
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
