// Base de Dados de Adestramento Canino - CãoSábio (Versão com Comandos por Nível)

// 1. MÉTODOS E TIPOS DE ADESTRAMENTO CANINO
const TRAINING_TYPES = [
    {
        id: 'positivo',
        name: 'Adestramento Positivo (Reforço Positivo - R+)',
        badge: 'Mais Recomendado pela Ciência',
        icon: '✨',
        tagColor: 'tag-ease',
        shortDesc: 'Foco em premiar os bons comportamentos com petiscos, carinho e elogios. Sem dor, medo ou punição.',
        description: 'Baseado na psicologia comportamental moderna, o Reforço Positivo ensina o cão o que FAZER em vez de apenas punir o que não fazer. Quando o cão acerta, ele recebe uma recompensa imediata.',
        pros: [
            'Fortalece profundamente o vínculo de confiança entre cão e tutor',
            'Cria cães felizes, confiantes e motivados a aprender',
            'Livre de dor, intimidação ou estresse crônico'
        ],
        cons: [
            'Exige consistência e paciência do tutor',
            'Requer controle correto das porções de petiscos para evitar sobrepeso'
        ],
        bestFor: 'Todos os cães, filhotes, cães de companhia e animais com histórico de medo ou ansiedade.',
        example: 'Quando o filhote senta, ele ganha um pedaço de frango desfiado. Ele aprende que sentar traz coisas maravilhosas!'
    },
    {
        id: 'balanceado',
        name: 'Adestramento Balanceado (Balanced Training)',
        badge: 'Combinação de Recompensa & Correção',
        icon: '⚖️',
        tagColor: 'tag-energy',
        shortDesc: 'Combina reforço positivo para ensinar novos comandos com correções neutras/leves para parar maus hábitos.',
        description: 'O método balanceado utiliza todos os 4 quadrantes do condicionamento operante. Usa petiscos e brinquedos para motivar a aprendizagem, mas introduz um marcador de correção ("Não" ou som "Psiu") com correções físicas leves ou contenção quando o cão desobedece intencionalmente um comando já consolidado.',
        pros: [
            'Fornece clareza absoluta entre o que é aceito e o que é proibido',
            'Muito utilizado no controle de cães de grande porte ou reativos na guia',
            'Estabelece limites claros rapidamente'
        ],
        cons: [
            'Se a correção for mal aplicada, pode gerar frustração ou medo',
            'Requer supervisão profissional para calibrar a intensidade correta'
        ],
        bestFor: 'Cães de médio/grande porte, cães com forte instinto de trabalho ou tutores que buscam obediência estruturada.',
        example: 'Premia-se o cão por andar ao lado. Se ele tentar avançar em um pombo, dá-se um toque leve na guia acompanhado de um "Psiu" neutro.'
    },
    {
        id: 'comportamental',
        name: 'Adestramento Científico / Comportamental (Clicker)',
        badge: 'Alta Precisão & Psicologia',
        icon: '🧠',
        tagColor: 'tag-ease',
        shortDesc: 'Usa marcadores sonoros precisos (clicker) e técnicas de dessensibilização para modificar fobias e reatividade.',
        description: 'Focado em entender a causa emocional do comportamento. Usa o clicker como marcador de segundo exato e aplica técnicas como contra-condicionamento (trocar emoção negativa por positiva).',
        pros: [
            'Precisão cirúrgica no ensino de truques complexos e autocontrole',
            'Ideal para tratar fobias graves (fogos, trovões, medo de estranhos)',
            'Estimula imensamente a capacidade de raciocínio lógico do cão'
        ],
        cons: [
            'Exige tempo de reação rápido do tutor ao clicar',
            'Curva de aprendizado inicial para o tutor dominar o timing'
        ],
        bestFor: 'Cães super inteligentes (Border Collie, Poodle), cães com fobias, reatividade ou treinamento de assistência.',
        example: 'O cão olha para um carro barulhento sem reagir -> "Clique!" -> Petisco. Ele passa a associar o carro a algo bom.'
    },
    {
        id: 'tradicional',
        name: 'Adestramento Tradicional (Liderança & Correção)',
        badge: 'Método Histórico de Obediência',
        icon: '🐕‍🦺',
        tagColor: 'tag-danger',
        shortDesc: 'Baseado na hierarquia, liderança firme e correção imediata dos comportamentos indesejados.',
        description: 'Desenvolvido originalmente para cães militares no século XX. Baseia-se no princípio de que o tutor deve ser o "líder de matilha" inquestionável, corrigindo erros com trancos de guia ou voz firme até que o cão se submeta.',
        pros: [
            'Gera obediência rápida sob pressão física',
            'Eficaz no bloqueio imediato de comportamentos perigosos'
        ],
        cons: [
            'Pode causar medo, ansiedade defensiva ou reatividade por agressividade se mal aplicado',
            'Não constrói motivação alegre no animal'
        ],
        bestFor: 'Cães de guarda de alta intensidade sob condutores experientes (requer cautela extrema).',
        example: 'Se o cão puxa a guia, recebe um tranco corretivo com comando "Junto!".'
    },
    {
        id: 'espelhamento',
        name: 'Aprendizado Social / Espelhamento ("Do As I Do")',
        badge: 'Aprendizado por Imitação',
        icon: '👥',
        tagColor: 'tag-ease',
        shortDesc: 'O cão aprende observando as atitudes do tutor ou de outro cão modelo já treinado.',
        description: 'Aproveita a natureza social dos cães. O animal observa um modelo (humano ou outro cão equilibrado) realizar uma ação e copia a conduta para receber uma recompensa coletiva.',
        pros: [
            'Forma extremamente natural de aprendizado para cães jovens',
            'Acelera o desfralde e a socialização ao conviver com cães adultos educados',
            'Muito divertido e interativo'
        ],
        cons: [
            'Depende da presença de um bom cão modelo ou de tutores expressivos',
            'Também pode fazer o cão copiar maus hábitos de outros animais'
        ],
        bestFor: 'Filhotes em casas com mais de um pet, cães altamente observadores e sociáveis.',
        example: 'O filhote observa o cão mais velho sentando e fazendo xixi no tapete higiênico e imita a ação imediatamente.'
    },
    {
        id: 'esportivo',
        name: 'Treinamento Esportivo & Trabalho (Agility / Faro)',
        badge: 'Alta Performance & Foco',
        icon: '🏃',
        tagColor: 'tag-energy',
        shortDesc: 'Focado em gasto de energia extrema, esportes caninos (Agility, Frisbee) e tarefas de trabalho.',
        description: 'Direcionado para raças de trabalho e alta energia. Canaliza o impulso natural de caça, corrida e pastoreio para modalidades esportivas como Agility, Canicross e Nosework (faro).',
        pros: [
            'Elimina 100% dos comportamentos destrutivos causados pelo tédio',
            'Promove saúde física e muscular impecável para o cão',
            'Desenvolve um nível incrível de sintonia e agilidade'
        ],
        cons: [
            'Exige tempo, equipamentos e dedicação física do tutor',
            'Não substitui a educação básica de convivência em casa'
        ],
        bestFor: 'Border Collies, Pastores, Retrievers, Beagles e raças hiperativas.',
        example: 'Percurso de obstáculos com túneis, rampas e saltos cronometrados com recompensas de brincadeiras com mordedor.'
    }
];

// 2. CATÁLOGO DE RAÇAS POPULARES
const BREEDS_DATA = [
    {
        id: 'labrador',
        name: 'Labrador Retriever',
        size: 'grande',
        sizeLabel: 'Porte Grande (25-36kg)',
        energy: 'alto',
        energyLabel: 'Energia Alta',
        ease: 'facil',
        easeLabel: 'Fácil de Adestrar',
        recommendedMethod: 'Positivo & Esportivo',
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
        temperament: ['Dócil', 'Sociável', 'Brincalhão', 'Inteligente', 'Leal'],
        description: 'Extremamente afetuoso e motivado por comida e elogios. É uma das raças mais receptivas ao adestramento positivo.',
        method: 'Aproveite o apetite natural com reforço positivo usando petiscos. Varie os treinos para evitar tédio e inclua jogos de buscar e natação.',
        alerts: [
            'Tendência a engolir objetos por impulso',
            'Pode puxar a guia por excesso de entusiasmo se não for treinado desde filhote',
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
        recommendedMethod: 'Balanceado / Positivo / Trabalho',
        image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=800&q=80',
        temperament: ['Protetor', 'Leal', 'Focado', 'Instinto de Trabalho', 'Inteligente'],
        description: 'Um cão de trabalho por excelência. Requer liderança serena, estrutura de rotina e estímulo mental constante.',
        method: 'Treinamento estruturado baseado em reforço positivo para comandos e limites claros na rotina diária.',
        alerts: [
            'Pode se tornar hiper-protetor com estranhos se faltar socialização',
            'Necessidade de estímulo físico e mental diário sob pena de latidos excessivos',
            'Reatividade na guia se sentir insegurança no tutor'
        ],
        specificTraining: {
            basic: 'Socialização intensa desde os 2 meses com pessoas, barulhos e outros animais.',
            advanced: 'Comandos à distância, percursos de obstáculos e treino de farejar objetos.',
            tips: 'Nunca use métodos violentos; o Pastor Alemão responde melhor à clareza e respeito.'
        }
    },
    {
        id: 'poodle',
        name: 'Poodle',
        size: 'medio',
        sizeLabel: 'Porte Variável (Pequeno a Médio)',
        energy: 'medio',
        energyLabel: 'Energia Média',
        ease: 'facil',
        easeLabel: 'Fácil de Adestrar',
        recommendedMethod: 'Positivo & Comportamental (Clicker)',
        image: 'https://images.unsplash.com/photo-1604544203195-25b410427329?auto=format&fit=crop&w=800&q=80',
        temperament: ['Super Inteligente', 'Alerta', 'Curioso', 'Adaptável', 'Afetuoso'],
        description: 'Considerada uma das raças mais inteligentes do mundo. Aprende truques rapidamente e adora agradar o tutor.',
        method: 'Sessões curtas e dinâmicas com foco em truques novos, clicker training e quebra-cabeças alimentares.',
        alerts: [
            'Pode "adestrar" o tutor se perceber inconsistência na rotina',
            'Sensibilidade a ambientes muito barulhentos ou agitados',
            'Latidos de alerta se não for ensinado o comando "Fica/Tranquilo"'
        ],
        specificTraining: {
            basic: 'Controle de latidos e hábito de ficar calmo na caminha.',
            advanced: 'Truques complexos (guardar brinquedos no cesto, girar, dar a pata alternada).',
            tips: 'Aprende tão rápido que o desafio principal é manter o treino motivante.'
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
        recommendedMethod: 'Positivo & Recompensas Apetitosas',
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
        recommendedMethod: 'Esportivo / Clicker / Positivo',
        image: 'https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=800&q=80',
        temperament: ['Genial', 'Obsessivo', 'Hiperativo', 'Focado', 'Trabalhador'],
        description: 'A raça numericamente mais inteligente. Requer autocontrole, esporte canino e estímulo mental constante.',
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
        recommendedMethod: 'Positivo & Aprendizado Social',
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
            tips: 'Associe o momento de higiene a momentos prazerosos com petiscos.'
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
        recommendedMethod: 'Positivo & Aprendizado Social',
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
        recommendedMethod: 'Balanceado / Positivo / Estruturado',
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
            tips: 'Nunca estimule a agressividade. O foco do treino deve ser a calma e autocontrole.'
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
        recommendedMethod: 'Positivo & Socialização',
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
        recommendedMethod: 'Positivo / Faro & Trabalho',
        image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80',
        temperament: ['Farejador', 'Determinado', 'Amigável', 'Curioso', 'Vocal'],
        description: 'Guiado quase 100% pelo faro. Cão alegre, mas extremamente movido por cheiros interessantes.',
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
        recommendedMethod: 'Positivo & Jogos Mentais',
        image: 'https://images.unsplash.com/photo-1612195583950-b8fd34c87093?auto=format&fit=crop&w=800&q=80',
        temperament: ['Persistente', 'Curioso', 'Valente', 'Brincalhão', 'Leal'],
        description: 'Caçador de toca por origem. É obstinado, inteligente e possui uma voz surpreendentemente forte.',
        method: 'Transforme o treino em brincadeiras de escavar brinquedos ou caçar petiscos em cobertas dobradas.',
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
        recommendedMethod: 'Positivo & Afetuoso',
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

// 3. TEMPERAMENTOS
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
        method: 'Adestramento Balanceado ou Positivo Estruturado com foco sob distrações.',
        alert: 'Fundamental socializar intensamente desde filhote para evitar desconfiança extrema.'
    },
    {
        title: 'Ativo & Trabalhador',
        icon: '⚡',
        breeds: 'Border Collie, Beagle',
        traits: 'Energia inagotável, alta inteligência prática, guiado por faro ou trabalho.',
        method: 'Treinamento Esportivo (Agility, Faro), Clicker e quebra-cabeças alimentares.',
        alert: 'Se não tiver ocupação mental, criará o próprio "trabalho" destruindo a casa.'
    },
    {
        title: 'Independente & Sensível',
        icon: '👑',
        breeds: 'Shih Tzu, Bulldog Francês, Dachshund',
        traits: 'Personalidade marcante, baixa tolerância à repetição exaustiva ou broncas.',
        method: 'Adestramento Positivo com treinos curtos (3 a 5 min) e prêmios irresistíveis.',
        alert: 'Desfralde pode requerer mais semanas de consistência sem desanimar.'
    }
];

// 4. FASES DA VIDA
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
                text: 'Apresente o filhote a pelo menos 100 experiências positivas (barulhos, pessoas, superfícies) antes dos 4 meses.'
            },
            {
                subtitle: 'Mordidas de Dentição (Biting)',
                text: 'Filhotes exploram o mundo pela boca. Nunca use as mãos como brinquedo. Redirecione imediatamente para mordedores.'
            },
            {
                subtitle: 'Desfralde & Tapete Higiênico',
                text: 'Leve o filhote ao local correto assim que ele acordar e 15 min após comer. Recompense com petisco no instante que terminar.'
            }
        ],
        proTip: 'Se o filhote errar o local do xixi, limpe sem falar nada. Broncas criam medo e fazem o cão esconder o xixi.'
    },
    {
        id: 'juvenil',
        title: 'Juvenil (6 a 18 meses)',
        phase: 'Fase Adolescente & Teste de Limites',
        badge: 'Energia Máxima',
        icon: '🐕',
        image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80',
        summary: 'Os hormônios afloram, a energia atinge o pico e o cão pode "esquecer" comandos. Exige paciência e rotina firme.',
        topics: [
            {
                subtitle: 'Gerenciamento de Energia e Exercícios',
                text: 'Aumente o gasto diário de energia com caminhadas estruturadas, corridas e brinquedos recheados.'
            },
            {
                subtitle: 'Início do Adestramento Formal',
                text: 'Treine a atenção do cão em locais com distrações (praças, parques). Reforce "Olha pra mim", "Junto" e "Fica".'
            },
            {
                subtitle: 'Prevenção de Reatividade na Guia',
                text: 'Ensine o cão a cruzar com outros cães mantendo o foco no tutor, recompensando a calma.'
            }
        ],
        proTip: 'Cães adolescentes que parecem teimosos estão apenas sobrecarregados de energia e hormônios.'
    },
    {
        id: 'adulto',
        title: 'Adulto (1,5 a 7 anos)',
        phase: 'Fase de Consolidação & Maturidade',
        badge: 'Equilíbrio',
        icon: '🦮',
        image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
        summary: 'O cão atinge a maturidade física e mental. Momentos para aprofundar truques avançados e manter a rotina saudável.',
        topics: [
            {
                subtitle: 'Consolidação de Comandos & Rotina',
                text: 'Manter a mente do cão ativa com treinos diários de 10 minutos para dar previsibilidade.'
            },
            {
                subtitle: 'Comandos Avançados & Desafios Mentais',
                text: 'Introduza comandos à distância, treino de controle de impulso e jogos de faro complexos.'
            },
            {
                subtitle: 'Manutenção da Socialização',
                text: 'Cães adultos precisam continuar interagindo pacificamente com a sociedade para manter habilidades mentais.'
            }
        ],
        proTip: 'Um cão adulto adestrado é um companheiro sem estresse. Invista no enriquecimento alimentar.'
    },
    {
        id: 'idoso',
        title: 'Idoso (7+ anos)',
        phase: 'Fase Sênior & Cuidados Especiais',
        badge: 'Sabedoria & Carinho',
        icon: '🐕‍🦺',
        image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80',
        summary: 'A velocidade diminui, mas o amor e a capacidade de aprender continuam intactos.',
        topics: [
            {
                subtitle: 'Adaptações Físicas & Exercícios Suaves',
                text: 'Troque corridas intensas por passeios mais curtos, no ritmo do cão. Tapetes antiderrapantes ajudam as articulações.'
            },
            {
                subtitle: 'Estímulo Cognitivo para Prevenir Demência',
                text: 'Jogos mentais leves de faro e lambedura (Lick mats) estimulam a liberação de endorfina.'
            },
            {
                subtitle: 'Paciência e Reforço Positivo Suave',
                text: 'Adapte os comandos incluindo sinais de mão bem visíveis e toques suaves caso haja perda auditiva.'
            }
        ],
        proTip: 'Cães idosos ainda ADORAM aprender. Usar reforço positivo com petiscos macios mantém a mente jovem.'
    }
];

// 5. BASE COMPLETA DE COMANDOS ORGANIZADOS POR NÍVEL (BÁSICO, INTERMEDIÁRIO E AVANÇADO)
const COMMANDS_BY_LEVEL = [
    // 🟢 NÍVEL BÁSICO
    {
        id: 'senta',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '🧘',
        name: '1. Senta',
        description: 'O comando fundamental para controle de ansiedade e início do adestramento.',
        steps: 'Segure o petisco na ponta do nariz do cão e mova-o lentamente para trás sobre a cabeça dele. Ao seguir o cheiro, a bunda naturalmente encostará no chão. Clique/Diga "Isso!" e entregue o prêmio.',
        rewardTip: 'Petisco macio de alto valor no exato segundo em que o bumbum tocar o chão.'
    },
    {
        id: 'deita',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '🛌',
        name: '2. Deita',
        description: 'Promove o relaxamento corporal e calma em momentos de agitação.',
        steps: 'Com o cão sentado, leve o petisco do nariz reto em direção ao chão entre as patas dianteiras. Quando ele abaixar os cotovelos até o chão, marque com "Isso!" e entregue a recompensa.',
        rewardTip: 'Alimente o cão mantendo o petisco no chão para ele não se levantar imediatamente.'
    },
    {
        id: 'vem',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '🏃💨',
        name: '3. Vem (Chamada de Emergência)',
        description: 'Comando de segurança vital para trazer o cão até você em qualquer situação.',
        steps: 'Em local seguro, agache-se com braços abertos e voz alegre: "Vem!". Quando o cão corra até você, faça uma festa com petiscos. NUNCA chame o cão pelo nome para dar bronca ou medicação.',
        rewardTip: 'Festa verbal efusiva combinada com múltiplos pedacinhos de queijo/frango.'
    },
    {
        id: 'solta',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '🎾',
        name: '4. Solta / Troca',
        description: 'Evita a posse de objetos e o perigo de ingestão de corpos estranhos.',
        steps: 'Nunca arranque objetos da boca com força. Mostre um petisco de valor MUITO maior perto do nariz dele. Quando ele abrir a boca para pegar o petisco, diga "Solta", entregue o prêmio e devolva o brinquedo.',
        rewardTip: 'Ensine que entregar um objeto faz com que ele ganhe algo ainda melhor!'
    },
    {
        id: 'fica',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '🛑',
        name: '5. Fica (Autocontrole Inicial)',
        description: 'Ensina o cão a manter a posição e controlar impulsos de sair correndo.',
        steps: 'Peça para o cão sentar. Diga "Fica" mostrando a palma da mão estendida. Dê meio passo para trás. Se ele continuar parado por 3 segundos, volte e recompense. Aumente o tempo gradualmente.',
        rewardTip: 'Aumente apenas um critério por vez: ou a distância, ou a duração.'
    },
    {
        id: 'olha-pra-mim',
        level: 'basico',
        levelLabel: '🟢 Nível Básico',
        levelBadgeClass: 'badge-basico',
        icon: '👀',
        name: '6. Olha pra Mim (Contato Visual)',
        description: 'Estabelece foco direto no tutor antes de qualquer outro comando.',
        steps: 'Leve o petisco do nariz do cão até a sua própria testa. No momento em que ele olhar nos seus olhos, diga "Isso!" e entregue o prisco. Com o tempo, use apenas o comando verbal "Foco".',
        rewardTip: 'Premie qualquer contato visual espontâneo durante os passeios.'
    },

    // 🟡 NÍVEL INTERMEDIÁRIO
    {
        id: 'junto',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🦮',
        name: '7. Junto (Caminhada Sem Puxar)',
        description: 'Transforma os passeios em momentos prazerosos e sem tensão na guia.',
        steps: 'Segure petiscos ao lado da sua perna esquerda. Comece a andar. Recompense a cada 2 passos que o cão der mantendo a cabeça ao lado da sua perna. Se a guia esticar, pare imediatamente e vire na direção oposta.',
        rewardTip: 'Passeio só continua com a guia frouxa. Guia esticada = estátua!'
    },
    {
        id: 'cama',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🏠',
        name: '8. Cama / Lugar',
        description: 'Ensina o cão a se dirigir a uma área de descanso quando chegam visitas.',
        steps: 'Aponte para a caminha e guie o cão com o petisco até lá. Quando ele pisar com as 4 patas na caminha, peça "Deita", marque "Isso!" e entregue um mordedor recheado na caminha.',
        rewardTip: 'Associe a caminha ao lugar mais relaxante da casa com brinquedos de roer.'
    },
    {
        id: 'nao-toca',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🍖',
        name: '9. Não Toca / Espera a Comida',
        description: 'Autocontrole absoluto diante de pratos de ração ou comida caindo no chão.',
        steps: 'Coloque um petisco na mão fechada. O cão vai lamber e tentar pegar. Mantenha a mão fechada. No segundo em que ele afastar o focinho e parar de tentar pegar, abra a mão e entregue OUTRO petisco.',
        rewardTip: 'O cão aprende que ignorar a comida tentadora faz com que ele ganhe a recompensa!'
    },
    {
        id: 'cumprimentar-sem-pular',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🐾',
        name: '10. Cumprimentar no Chão (Não Pular)',
        description: 'Ensina o cão a receber visitas com calma mantendo as patas no chão.',
        steps: 'Ao entrar em casa, se o cão pular, cruze os braços, olhe para o teto e ignore-o totalmente (sem falar nem tocar). Assim que ele colocar as 4 patas no chão ou sentar, abaixe-se e dê carinho e petisco.',
        rewardTip: 'Atenção e carinho só acontecem com as 4 patas em contato com o chão.'
    },
    {
        id: 'da-a-pata',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🤝',
        name: '11. Dá a Pata',
        description: 'Truque sociável e excelente para acostumar o cão a ter suas patas manuseadas.',
        steps: 'Peça o "Senta". Feche um petisco na mão e apresente perto do peito do cão. Ele tentará usar a pata para abrir sua mão. Assim que a pata tocar na sua mão, abra os dedos e entregue o prêmio.',
        rewardTip: 'Utilize para preparar o pet para o momento de cortar unhas ou limpar patinhas pós-passeio.'
    },
    {
        id: 'quietinho',
        level: 'intermediario',
        levelLabel: '🟡 Nível Intermediário',
        levelBadgeClass: 'badge-intermediario',
        icon: '🤫',
        name: '12. Quietinho / Silêncio',
        description: 'Cessa latidos excessivos sob comando de forma calma e positiva.',
        steps: 'Quando o cão latir para a campainha, deixe-o dar 2 latidos (alerta natural), vá até a porta, diga "Obrigado" e mostre um petisco super cheiroso. Ele vai parar de latir para cheirar. Diga "Quietinho" e entregue o prêmio.',
        rewardTip: 'Nunca grite com o cão; ele achará que você está "latindo" junto com ele.'
    },

    // 🔴 NÍVEL AVANÇADO
    {
        id: 'rola',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '🔄',
        name: '13. Rola (Giro 360° no Chão)',
        description: 'Truque divertido que exige flexibilidade, consciência corporal e foco.',
        steps: 'Com o cão em "Deita", leve o petisco do focinho em direção à paleta do ombro dele, forçando a cabeça a olhar para trás. Conforme o corpo tombar de lado, continue o arco com a mão até ele completar a volta.',
        rewardTip: 'Faça movimentos suaves com a mão para que o cão não perca o equilíbrio.'
    },
    {
        id: 'guarda-brinquedos',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '🧺',
        name: '14. Guarda Brinquedos no Cesto',
        description: 'O ápice da utilidade! O cão recolhe os objetos espalhados e coloca na caixa.',
        steps: 'Ensine primeiro a pegar um brinquedo com a boca ("Pega") e caminhar até o cesto. Posicione a sua mão sobre o cesto e diga "Solta". Quando o objeto cair dentro do cesto, faça um grande prêmio.',
        rewardTip: 'Treine a cadeia de comportamentos: Pegar -> Levar -> Soltar no cesto -> Ganhar festa!'
    },
    {
        id: 'fica-fora-de-visao',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '🙈',
        name: '15. Fica Fora de Visão (Distância Extrema)',
        description: 'O cão permanece na posição de Fica mesmo quando o tutor sai do cômodo.',
        steps: 'Peça "Fica" e "Deita" na sala. Saia do cômodo por 3 segundos e volte. Recompense. Aumente o tempo fora de visão gradualmente de 5s para 30s e depois 2 minutos.',
        rewardTip: 'Desenvolve máxima maturidade emocional e combate a dependência excessiva.'
    },
    {
        id: 'busca-por-nome',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '🧸',
        name: '16. Buscar Objeto pelo Nome',
        description: 'Estímulo cognitivo onde o cão diferencia "Bolinha" de "Urso" de "Corda".',
        steps: 'Apresente apenas 1 brinquedo por vez (ex: "Urso"). Brinque e fale a palavra várias vezes. Depois, coloque o Urso ao lado de outro objeto neutro e peça "Cadê o Urso?". Premie quando ele focar no Urso.',
        rewardTip: 'Cães inteligentes conseguem aprender mais de 30 nomes de objetos diferentes!'
    },
    {
        id: 'fingir-de-morto',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '💥',
        name: '17. Fingir de Morto (Bang!)',
        description: 'Truque cômico onde o cão tomba de lado e permanece imóvel ao sinal de arminha.',
        steps: 'Peça para deitar. Faça o gesto de arma com os dedos e diga "Bang!". Guie a cabeça do cão de lado até encostar a bochecha no chão. Marque "Isso!" no momento em que ele congelar de lado.',
        rewardTip: 'Aumente o tempo do congelamento antes de dar o petisco de liberação ("Ok!").'
    },
    {
        id: 'tocar-campainha',
        level: 'avancado',
        levelLabel: '🔴 Nível Avançado',
        levelBadgeClass: 'badge-avancado',
        icon: '🔔',
        name: '18. Tocar a Campainha para Ir ao Banheiro',
        description: 'Comunicação direta do cão avisando o tutor que precisa sair para o xixi.',
        steps: 'Pendure um sininho na maçaneta da porta de saída. Passe um pouco de pasta de amendoim ou petisco no sino. Quando o cão encostar o focinho e fizer barulho, abra a porta e leve-o ao banheiro.',
        rewardTip: 'Associe imediatamente o som do sino à abertura da porta para o banheiro.'
    }
];

// 6. QUIZ INTERATIVO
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
            { label: 'Atlético e elétrico, quer brincar o tempo todo', val: 'alto' },
            { label: 'Inagotável! Parece um motor de alta rotação', val: 'muito-alto' }
        ]
    },
    {
        id: 3,
        question: 'Qual a sua prioridade no treinamento?',
        options: [
            { label: 'Criar um vínculo amoroso sem nenhuma punição ou dor', val: 'positivo' },
            { label: 'Ter limites muito claros entre o permitido e o proibido com obediência rápida', val: 'balanceado' },
            { label: 'Superar medos, fobias de barulho ou reatividade com precisão técnica', val: 'comportamental' },
            { label: 'Canalizar energia em esportes, faro, corridas e desafios físicos', val: 'esportivo' }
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

// 7. FAQ (PERGUNTAS FREQUENTES)
const FAQ_DATA = [
    {
        question: 'Qual a diferença entre os comandos Básicos, Intermediários e Avançados?',
        answer: 'Os comandos Básicos (Senta, Deita, Vem, Fica, Solta, Olha pra Mim) constroem o foco e a segurança. Os Intermediários (Junto, Cama, Não Toca, Não Pular, Dá a Pata, Quietinho) resolvem problemas da convivência diária. Os Avançados (Rola, Guardar Brinquedos, Fica Fora de Visão, Buscar por Nome, Bang, Campainha) desafiam a inteligência e estimulam o cão mentamente.'
    },
    {
        question: 'Quanto tempo leva para um cão dominar um comando novo?',
        answer: 'Com sessões diárias de 5 a 10 minutos de reforço positivo, a maioria dos cães entende o mecanismo básico de um comando em 3 a 5 dias. Para que o comando seja automatizado sob distrações fortes (como na rua ou com visitas), leva de 3 a 6 semanas de repetição.'
    },
    {
        question: 'Qual a diferença entre Adestramento Positivo e Adestramento Balanceado?',
        answer: 'O Adestramento Positivo foca exclusivamente no reforço de comportamentos desejados usando prêmios, sem usar punições físicas ou intimidação. Já o Adestramento Balanceado combina o uso de recompensas para ensinar novos comandos com correções leves (como toques de guia ou marcadores vocais de erro) para interromper desobediências ou comportamentos indesejados.'
    },
    {
        question: 'Adestramento positivo realmente funciona com raças fortes ou teimosas?',
        answer: 'Sim, absolutamente! A ciência comportamental comprova que o reforço positivo cria motivação interna no cão. Raças fortes (como Rottweiler ou Pastor Alemão) ou teimosas (como Bulldogs ou Dachshunds) respondem muito melhor a recompensas de alto valor do que à força física, que pode gerar agressividade defensiva.'
    },
    {
        question: 'Qual a idade ideal para começar a adestrar um cão?',
        answer: 'A partir dos 50 dias de vida! Filhotes já podem aprender nome, desfralde no tapete higiênico e comandos básicos de "Senta" com reforço positivo. Cães adultos e idosos também aprendem perfeitamente em qualquer etapa da vida!'
    },
    {
        question: 'Quando devo procurar um adestrador ou comportamentista profissional?',
        answer: 'Se o seu cão apresentar comportamentos de agressividade grave (morder pessoas ou outros cães), fobias intensas (pânico extremo de trovões/fogos) ou automutilação, é fundamental contratar um profissional certificado presencialmente.'
    }
];
