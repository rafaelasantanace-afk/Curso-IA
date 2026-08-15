// Base de Dados de Adestramento Canino - CãoSábio

const BREEDS_DATA = [
  {
    id: 'labrador',
    name: 'Labrador Retriever',
    size: 'grande', // pequeno, médio, grande
    sizeLabel: 'Porte Grande (25-36kg)',
    energy: 'alto', // baixo, médio, alto, muito alto
    energyLabel: 'Energia Alta',
    ease: 'facil', // facil, medio, dificil
    easeLabel: 'Fácil de Adestrar',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
    temperament: ['Dócil', 'Sociável', 'Brincalhão', 'Inteligente', 'Leal'],
    description: 'Extremamente afetuoso e motivado por comida e elogios. É uma das raças mais receptivas ao adestramento positivo.',
    method: 'Aproveite o apetite natural com reforço positivo usando petiscos. Varie os treinos para evitar tédio e inclua jogos de buscar.',
    alerts: [
      'Tendência a engolir objetos por impulso',
      'Pode puxar a guiapor excesso de entusiasmo se não for treinado desde filhote',
      'Ansiedade leve quando deixado sozinho por longos períodos'
    ],
    specificTraining: {
      basic: 'Ensino de caminhada calma junto à guia e comando "Solta" (essencial devido à mania de morder objetos).',
      advanced: 'Jogos de cobro de objetos, esconde-esconde com petiscos e natação controlada.',
      tips: 'Apresente brinquedos recheáveis (Kongs) para canalizar a mastigação positiva.'
    }
  },
  {
    id: 'pastor-alemao',
    name: 'Pastor Alemão',
    size: 'grande',
    sizeLabel: 'Porte Grande (30-40kg)',
    energy: 'alto',
    energyLabel: 'Energia Alta',
    ease: 'facil',
    easeLabel: 'Fácil de Adestrar',
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=800&q=80',
    temperament: ['Protetor', 'Leal', 'Focado', 'Forte Instinto de Trabalho', 'Inteligente'],
    description: 'Um cão de trabalho por excelência. Precisa de liderança serena, consistência e estímulo mental contínuo.',
    method: 'Treinamento estruturado baseado em rotina, clicker training e tarefas de agilidade ou obediência avançada.',
    alerts: [
      'Pode se tornar hiper-protetor com estranhos se faltar socialização',
      'Necessidade de estímulo físico e mental diário sob pena de latidos excessivos',
      'Reatividade na guia se sentir insegurança no tutor'
    ],
    specificTraining: {
      basic: 'Socialização intensa desde os 2 meses com pessoas, barulhos e outros animais.',
      advanced: 'Comandos à distância, percursos de obstáculos e treino de farejar objetos.',
      tips: 'Nunca use métodos punitivos; o Pastor Alemão responde muito melhor ao respeito e clareza nos comandos.'
    }
  },
  {
    id: 'poodle',
    name: 'Poodle',
    size: 'medio', // pode ser toy, médio ou grande, classificado como médio
    sizeLabel: 'Porte Variável (Pequeno a Médio)',
    energy: 'medio',
    energyLabel: 'Energia Média',
    ease: 'facil',
    easeLabel: 'Fácil de Adestrar',
    image: 'https://images.unsplash.com/photo-1604544203195-25b410427329?auto=format&fit=crop&w=800&q=80',
    temperament: ['Super Inteligente', 'Alerta', 'Curioso', 'Adaptável', 'Afetuoso'],
    description: 'Considerada uma das raças mais inteligentes do mundo. Aprende truques rapidamente e adora agradar o tutor.',
    method: 'Sessões curtas e dinâmicas com foco em truques novos e quebra-cabeças alimentares.',
    alerts: [
      'Pode "adestrar" o tutor se perceber inconsistência na rotina',
      'Sensibilidade a ambientes muito barulhentos ou agitados',
      'Latidos de alerta se não for ensinado o comando "Fica/Tranquilo"'
    ],
    specificTraining: {
      basic: 'Controle de latidos e hábito de ficar calmo na caminha.',
      advanced: 'Truques complexos (guardar brinquedos no cesto, girar, dar a pata alternada).',
      tips: 'Aprende tão rápido que o desafio principal é manter o treino motivante e desafiador.'
    }
  },
  {
    id: 'bulldog-frances',
    name: 'Bulldog Francês',
    size: 'pequeno',
    sizeLabel: 'Porte Pequeno (8-14kg)',
    energy: 'baixo',
    energyLabel: 'Energia Baixa',
    ease: 'medio',
    easeLabel: 'Facilidade Média',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    temperament: ['Divertido', 'Cômico', 'Teimoso', 'Afetuoso', 'Sociável'],
    description: 'Companheiro perfeito para apartamentos. Tem personalidade marcante e uma leve teimosia charmosa.',
    method: 'Reforço positivo imediato com petiscos macios e muito elogio motivacional. Treinos curtos de 5 minutos.',
    alerts: [
      'Intolerância ao calor intenso (braquicefálico) — evite treinos no sol',
      'Tendência à ansiedade de separação se mimado em excesso',
      'Pode teimar se achar a sessão entediante ou longa'
    ],
    specificTraining: {
      basic: 'Desfralde no sanitário canino/tapete e controle de ansiedade de separação.',
      advanced: 'Caminhada tranquila sem puxar e comando "Cama".',
      tips: 'Respeite os limites respiratórios do cão. Faça pausas frequentes para hidratação.'
    }
  },
  {
    id: 'border-collie',
    name: 'Border Collie',
    size: 'medio',
    sizeLabel: 'Porte Médio (14-20kg)',
    energy: 'muito-alto',
    energyLabel: 'Energia Muito Alta',
    ease: 'facil',
    easeLabel: 'Fácil de Adestrar',
    image: 'https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=800&q=80',
    temperament: ['Genial', 'Obsessivo', 'Hiperativo', 'Focado', 'Trabalhador'],
    description: 'A raça numericamente mais inteligente. Requer auto-controle, esporte canino e estímulo mental constante.',
    method: 'Clicker training, frisbee, agility e resolução de tarefas lógicas de alta complexidade.',
    alerts: [
      'Pode tentar "pastorear" crianças, carros ou outros animais de estimação',
      'Comportamentos compulsivos (perseguir luzes/sombras) se faltar exercício',
      'Não recomendado para tutores sedentários'
    ],
    specificTraining: {
      basic: 'Ensinar o "botão de desliga" (comando para relaxar voluntariamente).',
      advanced: 'Agility, disc dog, identificação de brinquedos por nome (mais de 50 palavras).',
      tips: 'Exercício mental cansa mais um Border Collie do que apenas corrida física.'
    }
  },
  {
    id: 'shih-tzu',
    name: 'Shih Tzu',
    size: 'pequeno',
    sizeLabel: 'Porte Pequeno (4-8kg)',
    energy: 'baixo',
    energyLabel: 'Energia Baixa',
    ease: 'dificil',
    easeLabel: 'Treino Requer Paciência',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
    temperament: ['Calmo', 'Carinhoso', 'Independente', 'Gentil', 'Nobre'],
    description: 'Cão de companhia histórico das cortes reais chinesas. Amável, mas por vezes focado nos próprios interesses.',
    method: 'Recompensas altamente apetitosas (frango cozido desfiado, queijo branco) e muita repetição paciente.',
    alerts: [
      'Desfralde costuma demorar mais tempo — exige consistência sem bronca',
      'Comportamento de posse com brinquedos se não for trabalhado cedo',
      'Teimosia quando pressionado com rigor'
    ],
    specificTraining: {
      basic: 'Rotina rigorosa de horários para xixi/cocô e aceitação de escovação de pelos.',
      advanced: 'Comando "Senta", "Fica" e andar calmo ao lado.',
      tips: 'Associe o momento de higiene e escovação a momentos prazeroso com petiscos.'
    }
  },
  {
    id: 'golden-retriever',
    name: 'Golden Retriever',
    size: 'grande',
    sizeLabel: 'Porte Grande (27-34kg)',
    energy: 'alto',
    energyLabel: 'Energia Alta',
    ease: 'facil',
    easeLabel: 'Fácil de Adestrar',
    image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&w=800&q=80',
    temperament: ['Amoroso', 'Sociável', 'Paciente', 'Gentil', 'Entusiasta'],
    description: 'O cão de família por excelência. Ama interagir com pessoas, outros cães e aprender brincando.',
    method: 'Reforço positivo festivo, jogos de trazer objetos na boca e treinos de autocontrole.',
    alerts: [
      'Pode pular nas pessoas por excesso de carinho ao cumprimentar',
      'Hábito de pegar tudo com a boca — precisa aprender "Troca" e "Solta"',
      'Sensibilidade emocional a broncas ríspidas'
    ],
    specificTraining: {
      basic: 'Comando "Cumprimenta no chão" (não pular) e "Solta".',
      advanced: 'Treino de cão de assistência/terapia ou rastreamento recreativo.',
      tips: 'Aproveite seu desejo ardente de agradar; uma festa verbal vale tanto quanto um petisco!'
    }
  },
  {
    id: 'rottweiler',
    name: 'Rottweiler',
    size: 'grande',
    sizeLabel: 'Porte Grande (35-50kg)',
    energy: 'medio',
    energyLabel: 'Energia Média/Alta',
    ease: 'medio',
    easeLabel: 'Facilidade Média (Requer Firmeza)',
    image: 'https://images.unsplash.com/photo-1567752881298-894bb81f9379?auto=format&fit=crop&w=800&q=80',
    temperament: ['Corajoso', 'Leal', 'Autoconfiante', 'Protetor', 'Tranquilo'],
    description: 'Cão forte, calmo e extremamente dedicado à família. Precisa de tutores experientes e calmos.',
    method: 'Treinamento baseado em liderança benevolente, regras claras desde filhote e recompensa por foco.',
    alerts: [
      'Territorialismo natural — exige socialização contínua com visitas',
      'Força física elevada — indispensável treinar andar sem puxar na guia',
      'Aparência impõe respeito; é dever do tutor garantir um cão equilibrado'
    ],
    specificTraining: {
      basic: 'Foco no tutor sob distrações e comando "Deita/Fica" prolongado.',
      advanced: 'Treinamento de obediência rígida mas positiva, guarda de objetos sob comando.',
      tips: 'Nunca estimule a agressividade. O foco do treino deve ser a calma e auto-controle.'
    }
  },
  {
    id: 'chihuahua',
    name: 'Chihuahua',
    size: 'pequeno',
    sizeLabel: 'Porte Pequeno (1.5-3kg)',
    energy: 'medio',
    energyLabel: 'Energia Média',
    ease: 'medio',
    easeLabel: 'Facilidade Média',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
    temperament: ['Valente', 'Alerta', 'Possessivo', 'Vivo', 'Expressivo'],
    description: 'Pequeno no tamanho, gigante na personalidade. Tende a escolher um "tutor favorito" e protegê-lo.',
    method: 'Trate-o como um cão de verdade, não como um objeto de colo. Sessões curtas com reforço de coragem.',
    alerts: [
      'Síndrome do Cão Pequeno (permitir comportamentos errados só porque é pequeno)',
      'Latidos em excesso por insegurança ou defensividade',
      'Medo de cães grandes se não for socializado com cuidado'
    ],
    specificTraining: {
      basic: 'Caminhar com as próprias patas na guia e aceitar aproximação de estranhos.',
      advanced: 'Comando "Quietinho" para cessar latidos e "Caminha".',
      tips: 'Premie o cão quando ele se mantiver calmo com quatro patas no chão.'
    }
  },
  {
    id: 'beagle',
    name: 'Beagle',
    size: 'medio',
    sizeLabel: 'Porte Médio (9-14kg)',
    energy: 'alto',
    energyLabel: 'Energia Alta',
    ease: 'dificil',
    easeLabel: 'Treino Requer Persistência',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80',
    temperament: ['Farejador', 'Determinado', 'Amigável', 'Curioso', 'Vocal'],
    description: 'Guiado quase que 100% pelo faro. Cão alegre, mas extremamente movido por cheiros interessantes.',
    method: 'Treino de busca olfativa (Nosework), petiscos com cheiro forte e treinos em ambientes controlados.',
    alerts: [
      'Gosta de fugir seguindo rastros de cheiro se a porta estiver aberta',
      'Uivo e latido característicos quando frustrado ou sozinho',
      'Dificuldade em manter foco se houver comida ou cheiros por perto'
    ],
    specificTraining: {
      basic: 'Comando de chamada (Vem) com recompensa épica e treino na guia longa.',
      advanced: 'Jogos de caça ao tesouro por faro e rastreamento de brinquedos.',
      tips: 'Torne-se o elemento mais interessante do ambiente superando os cheiros ao redor!'
    }
  },
  {
    id: 'dachshund',
    name: 'Dachshund (Teckel/Salsicha)',
    size: 'pequeno',
    sizeLabel: 'Porte Pequeno (5-9kg)',
    energy: 'medio',
    energyLabel: 'Energia Média',
    ease: 'medio',
    easeLabel: 'Facilidade Média',
    image: 'https://images.unsplash.com/photo-1612195583950-b8fd34c87093?auto=format&fit=crop&w=800&q=80',
    temperament: ['Persistente', 'Curioso', 'Valente', 'Brincalhão', 'Leal'],
    description: 'Caçador de toca por origem. É obstinado, inteligente e possui uma voz surpreendentemente forte.',
    method: 'Transforme o treino em brincadeiras de escavar brinquedos ou caçar petiscos em cobretas cortadas.',
    alerts: [
      'Cuidado especial com a coluna (evitar saltos de sofás/escadas)',
      'Gosto por cavar o jardim ou rasgar estofados se entediado',
      'Pode ser protetor do seu espaço pessoal'
    ],
    specificTraining: {
      basic: 'Rampas de acesso para móveis e comando de "Fica no chão".',
      advanced: 'Túneis de agility adaptados e busca de objetos ocultos.',
      tips: 'Fortaleça a musculatura abdominal através de caminhadas regulares em terreno plano.'
    }
  },
  {
    id: 'pug',
    name: 'Pug',
    size: 'pequeno',
    sizeLabel: 'Porte Pequeno (6-8kg)',
    energy: 'baixo',
    energyLabel: 'Energia Baixa/Média',
    ease: 'medio',
    easeLabel: 'Facilidade Média',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80',
    temperament: ['Carinhoso', 'Engraçado', 'Sociável', 'Dócil', 'Gosta de Sombra'],
    description: 'Criado puramente para ser o melhor amigo do homem. Amável, sensível e perfeitamente adaptado à rotina caseira.',
    method: 'Sessões divertidas com petiscos leves e magros (a raça engorda fácil) e muito reforço afetuoso.',
    alerts: [
      'Tendência à obesidade se a dieta não for regulada',
      'Sensível ao calor extremo e exercícios intensos',
      'Chora ou segue o tutor por toda a casa se não aprender independência'
    ],
    specificTraining: {
      basic: 'Treino de independência (ficar feliz com brinquedo recheado enquanto o tutor trabalha).',
      advanced: 'Comandos divertidos de "Rola", "Dá a pata" e "Procura".',
      tips: 'Use petiscos de baixa caloria como cubinhos de cenoura cozida para os treinos.'
    }
  }
];

const TEMPERAMENTS_SUMMARY = [
  {
    title: 'Dócil & Sociável',
    icon: '❤️',
    breeds: 'Golden Retriever, Labrador, Poodle, Pug',
    traits: 'Amigável com estranhos, motivado a agradar, alta tolerância emocional.',
    method: 'Reforço positivo com petiscos, festas verbais e brincadeiras de arremesso.',
    alert: 'Atenção aos puros saltos de alegria e mania de cumprimentar todos na rua.'
  },
  {
    title: 'Protetor & Focado',
    icon: '🛡️',
    breeds: 'Pastor Alemão, Rottweiler',
    traits: 'Alerta, leal, instinto territorial, necessidade de liderança serena e regras.',
    method: 'Obediência formal, treino de controle de impulsos e foco sob distrações.',
    alert: 'Fundamental socializar intensamente desde filhote para evitar desconfiança extrema.'
  },
  {
    title: 'Ativo & Trabalhador',
    icon: '⚡',
    breeds: 'Border Collie, Beagle',
    traits: 'Energia inagotável, alta inteligência prática, guiado por faro ou trabalho.',
    method: 'Clicker training, esportes caninos (agility, disc dog), quebra-cabeças alimentares.',
    alert: 'Se não tiver ocupação mental, criará o próprio "trabalho" destruindo a casa.'
  },
  {
    title: 'Independente & Sensível',
    icon: '👑',
    breeds: 'Shih Tzu, Bulldog Francês, Dachshund',
    traits: 'Personalidade marcante, baixa tolerância à repetição exaustiva ou broncas.',
    method: 'Treinos curtos (3 a 5 min), prêmios irresistíveis e ambiente sem pressão.',
    alert: 'Desfralde pode requerer mais semanas de consistência sem desanimar.'
  }
];

const LIFE_STAGES = [
  {
    id: 'filhote',
    title: 'Filhote (0 a 6 meses)',
    phase: 'Fase de Socialização & Absorção',
    badge: 'Fase Crítica',
    icon: '🐶',
    image: 'https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=800&q=80',
    summary: 'A janela de ouro da vida do cão! Tudo o que ele vivenciar com segurança nesta fase moldará seu temperamento adulto.',
    topics: [
      {
        subtitle: 'Socialização Precoce (Janela de Ouro)',
        text: 'Apresente o filhote a pelo menos 100 experiências positivas (barulho de liquidificador, chuva, crianças, carros, superfícies diferentes) antes dos 4 meses.'
      },
      {
        subtitle: 'Mordidas de Dentição (Biting)',
        text: 'Filhotes exploram o mundo pela boca. Nunca use as mãos como brinquedo. Quando ele morder, redirecione IMEDIATAMENTE para um brinquedo de borracha gelado ou mordedor.'
      },
      {
        subtitle: 'Desfralde & Tapete Higiênico',
        text: 'Leve o filhote ao local correto assim que ele acordar, 15 min após comer e após brincar. Recompense COM PETISCO no exato segundo em que ele terminar de fazer no local certo.'
      }
    ],
    proTip: 'Se o filhote errar o local do xixi, limpe sem falar nada. Broncas criam medo e fazem o cão esconder o xixi debaixo dos móveis.'
  },
  {
    id: 'juvenil',
    title: 'Juvenil (6 a 18 meses)',
    phase: 'Fase Adolescente & Teste de Limites',
    badge: 'Energia Máxima',
    icon: '🐕',
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80',
    summary: 'Os hormônios afloram, a energia atinge o pico e o cão pode "esquecer" comandos que já sabia. Exige paciência e rotina firme.',
    topics: [
      {
        subtitle: 'Gerenciamento de Energia e Exercícios',
        text: 'Aumente o gasto diário de energia com caminhadas estruturadas, corridas e enriquecimento ambiental (brinquedos recheados, caça a petiscos).'
      },
      {
        subtitle: 'Início do Adestramento Formal',
        text: 'Treine a atenção do cão em locais com distrações (praças, parques). Reforce comandos como "Olha pra mim", "Junto" e "Fica".'
      },
      {
        subtitle: 'Prevenção de Reatividade na Guia',
        text: 'Ensine o cão a cruzar com outros cães na rua mantendo o foco no tutor, recompensando a calma em vez da agitação por cumprimentos.'
      }
    ],
    proTip: 'Cães adolescentes que parecem teimosos estão apenas sobrecarregados de energia e hormônios. Mantenha a consistência sem perder a calma.'
  },
  {
    id: 'adulto',
    title: 'Adulto (1,5 a 7 anos)',
    phase: 'Fase de Consolidação & Maturidade',
    badge: 'Equilíbrio',
    icon: '🦮',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
    summary: 'O cão atinge a maturidade física e mental. É o momento ideal para aprofundar truques avançados e manter a rotina saudável.',
    topics: [
      {
        subtitle: 'Consolidação de Comandos & Rotina',
        text: 'Manter a mente do cão ativa com treinos diários de 10 minutos. Cães adultos precisam de previsibilidade na rotina para se sentirem seguros.'
      },
      {
        subtitle: 'Comandos Avançados & Desafios Mentais',
        text: 'Introduza comandos à distância, treino de controle de impulso (esperar o prato de comida liberado) e jogos de faro complexos.'
      },
      {
        subtitle: 'Manutenção da Socialização',
        text: 'Mesmo cães adultos precisam continuar interagindo pacificamente com a sociedade para não perderem suas habilidades sociais.'
      }
    ],
    proTip: 'Um cão adulto adestrado é um companheiro sem estresse. Invista no enriquecimento alimentar para momentos em que ele fica sozinho.'
  },
  {
    id: 'idoso',
    title: 'Idoso (7+ anos)',
    phase: 'Fase Sênior & Cuidados Especiais',
    badge: 'Sabedoria & Carinho',
    icon: '🐕‍🦺',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80',
    summary: 'A velocidade diminui, mas o amor e a capacidade de aprender continuam intactos. O treino foca no bem-estar e cognição.',
    topics: [
      {
        subtitle: 'Adaptações Físicas & Exercícios Suaves',
        text: 'Troque corridas intensas por passeios mais curtos, no ritmo do cão. Coloque tapetes antiderrapantes pela casa para proteger as articulações.'
      },
      {
        subtitle: 'Estímulo Cognitivo para Prevenir Demência (DCC)',
        text: 'Jogos mentais leves de faro e lambedura (Lick mats) estimulam a liberação de endorfina e mantêm o cão sênior mentalmente ágil.'
      },
      {
        subtitle: 'Paciência e Reforço Positivo Suave',
        text: 'O cão velhinho pode ter perda auditiva ou visual. Adapte os comandos incluindo sinais de mão bem visíveis e toques suaves.'
      }
    ],
    proTip: 'Cães idosos ainda ADORAM aprender. Usar reforço positivo com petiscos macios mantém a chama da juventude acesa.'
  }
];

const TRAINING_TECHNIQUES = [
  {
    title: 'Reforço Positivo (Positive Reinforcement)',
    description: 'A técnica recomendada pela ciência veterinária moderna. Recompensa-se o comportamento correto no instante em que ele ocorre, fazendo com que o cão queira repeti-lo com alegria.',
    icon: '✨',
    points: [
      'Uso de petiscos de alto valor (frango, queijo, petiscos macios)',
      'Elogios entusiasmados e carinho estratégico',
      'Zero medo ou dor — fortalecimento do vínculo de confiança'
    ]
  },
  {
    title: 'Clicker Training (Marcação de Precisão)',
    description: 'O clicker é um pequeno dispositivo que faz um som "clique". Ele funciona como um marcador preciso de segundo: o cão ouve o clique e sabe EXATAMENTE qual atitude gerou o prêmio.',
    icon: '🎯',
    points: [
      'Carregando o clicker: Clique = Petisco (faça 20 vezes até o cão associar)',
      'Marque o comportamento no microssegundo correto',
      'Excelente para ensinar truques complexos e autocontrole'
    ]
  },
  {
    title: 'Redirecionamento & Gestão de Ambiente',
    description: 'Em vez de dizer "Não!" (que não ensina o que fazer), mostre ao cão qual é o comportamento correto aceito no lugar do errado.',
    icon: '🔄',
    points: [
      'Morde o sofá? Diga um som neutro e ofereça o mordedor de chifre/nylon',
      'Pula nas visitas? Ensine a sentar antes de ganhar atenção',
      'Prevenir o erro ajustando o ambiente (guardar sapatos)'
    ]
  }
];

const BASIC_COMMANDS = [
  {
    name: '1. Senta',
    steps: 'Segure o petisco na ponta do nariz do cão e mova-o lentamente para trás sobre a cabeça dele. Ao seguir o cheiro, a bunda naturalmente encostará no chão. Clique/Diga "Isso!" e entregue o petisco.'
  },
  {
    name: '2. Fica (Auto-controle)',
    steps: 'Peça para o cão sentar. Diga "Fica" mostrando a palma da mão. Dê meio passo para trás. Se ele continuar sentado por 2 segundos, volte e recompense. Vá aumentando a distância e tempo gradualmente.'
  },
  {
    name: '3. Vem (Chamada de Emergência)',
    steps: 'Em local seguro, agache-se com braços abertos e voz alegre: "Vem!". Quando o cão corra até você, faça uma festa com petiscos maravilhosos. NUNCA chame o cão pelo nome para dar bronca ou medicação.'
  },
  {
    name: '4. Solta / Troca',
    steps: 'Nunca arranque objetos da boca do cão com força. Mostre um petisco de valor MUITO maior no nariz dele. Quando ele abrir a boca para pegar o petisco, diga "Solta", entregue o petisco e devolva o brinquedo.'
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Qual é a idade do seu cão atualmente?',
    options: [
      { label: 'Filhote (0 a 6 meses)', val: 'filhote' },
      { label: 'Adolescente/Juvenil (6 a 18 meses)', val: 'juvenil' },
      { label: 'Adulto (1,5 a 7 anos)', val: 'adulto' },
      { label: 'Idoso (7+ anos)', val: 'idoso' }
    ]
  },
  {
    id: 2,
    question: 'Como você descreve o nível de energia do seu cão?',
    options: [
      { label: 'Super tranquilo, prefere dormir e curtir o sofá', val: 'baixo' },
      { label: 'Moderado, gosta de passear mas relaxa em casa', val: 'medio' },
      { label: 'Atético e elétrico, quer brincar o tempo todo', val: 'alto' },
      { label: 'Inagotável! Parece um motor de alta rotação', val: 'muito-alto' }
    ]
  },
  {
    id: 3,
    question: 'Qual o maior desafio de comportamento no momento?',
    options: [
      { label: 'Fazer xixi/cocô no lugar certo ou mordidas em mãos', val: 'desfralde' },
      { label: 'Puxar muito a guia nos passeios ou pular nas pessoas', val: 'guia' },
      { label: 'Latidos excessivos, ansiedade ou choro ao ficar sozinho', val: 'ansiedade' },
      { label: 'Apenas aprender truques novos e comandos avançados', val: 'avancado' }
    ]
  },
  {
    id: 4,
    question: 'Quanto tempo diário você pode dedicar a treinos focados?',
    options: [
      { label: '5 a 10 minutos (sessões curtas e dinâmicas)', val: 'curto' },
      { label: '15 a 30 minutos por dia', val: 'medio' },
      { label: 'Mais de 45 minutos (incluindo passeios e exercícios)', val: 'longo' }
    ]
  }
];

const FAQ_DATA = [
  {
    question: 'Adestramento positivo realmente funciona com raças "teimosas" ou fortes?',
    answer: 'Sim, absolutamente! A ciência comportamental comprova que o reforço positivo cria uma motivação interna genuína no cão. Raças fortes (como Rottweiler ou Pastor Alemão) ou ditas teimosas (como Bulldogs ou Dachshunds) respondem muito melhor ao respeito e recompensas certas do que à punição física, que gera medo e agressividade defensiva.'
  },
  {
    question: 'Qual a idade ideal para começar a adestrar um filhote?',
    answer: 'A partir dos 50 dias de vida! O filhote já pode e deve aprender nome, desfralde no tapete higiênico, comandos básicos de "Senta" e a aceitar o manuseio das patinhas e orelhas, sempre com reforço positivo e petiscos adequados para filhotes.'
  },
  {
    question: 'Meu cão já é adulto/idoso. Ele ainda pode ser adestrado?',
    answer: 'Com certeza! O ditado "cão velho não aprende truque novo" é um mito total. Cães de qualquer idade conseguem aprender novos comportamentos. A diferença é que cães adultos podem precisar de mais repetições para desaprender hábitos antigos, mas aprendem com muito entusiasmo.'
  },
  {
    question: 'O que fazer se o meu cão morde minhas mãos quando quer brincar?',
    answer: 'Nunca use as mãos como presas de brincadeira. Se o filhote morder sua mão ou roupa, emita um som de ai! em tom agudo, fique imóvel por 5 segundos (retirando a atenção) e em seguida ofereça um mordedor de borracha apropriado.'
  },
  {
    question: 'Como resolver a ansiedade de separação quando saio de casa?',
    answer: 'Comece acostumando o cão a ficar sozinho em um cômodo por alguns minutos enquanto você está em casa. Sempre que for sair, ofereça um brinquedo recheável de alto valor (como um Kong recheado com comida úmida congelada). Não faça despedidas dramáticas nem festas efusivas assim que voltar.'
  },
  {
    question: 'Quando devo procurar um adestrador ou comportamentista profissional?',
    answer: 'Se o seu cão apresentar comportamentos de agressividade grave (morder pessoas ou outros cães), fobias intensas (pânico extremo de barulhos/fogos) ou automutilação, é fundamental contratar um profissional certificado em adestramento positivo e um médico veterinário comportamentista.'
  }
];
