export const NICHES = [
  "Marketing Digital",
  "Moda & Estilo",
  "Fitness & Saúde",
  "Estética & Beleza",
  "Humor & Entretenimento",
  "Motivação & Mindset",
  "Tecnologia & IA",
  "Finanças & Investimentos",
  "Educação & Idiomas",
  "Culinária & Gastronomia",
  "Viagem & Turismo",
  "Arquitetura & Decoração"
];

export const TONES = [
  "Autoridade (Sério e Direto)",
  "Descontraído (Leve e Amigável)",
  "Polêmico (Gera debate)",
  "Motivacional (Inspirador)",
  "Urgente (Focado em vendas)",
  "Educativo (Tutorial rápido)",
  "Misterioso (Curiosidade)"
];

export const PLACEHOLDERS = [
  "Como vender mais sem gastar com anúncios...",
  "3 erros que estão matando seu engajamento...",
  "O segredo para emagrecer comendo o que gosta...",
  "Looks para trabalhar gastando pouco...",
  "Ferramentas de IA que ninguém te contou..."
];

export const VIRAL_HOOKS = [
  "Esse é o jeito mais preguiçoso de...",
  "Esses são os...",
  "Isso vai mudar a forma como você...",
  "Se você está com [PROBLEMA] escute isso atenciosamente",
  "A razão número um pra você não estar no [OBJETIVO] é...",
  "Você já parou pra pensar nisso?",
  "Ninguém te conta isso, mas...",
  "É assim que você muda o jogo.",
  "Fica até o final, porque isso pode te ajudar de verdade.",
  "Isso aqui é pra você que tá cansado de...",
  "Se eu soubesse disso antes, teria economizado muito tempo.",
  "Você também sente isso ou é só comigo?",
  "Isso aqui pode parecer simples, mas faz toda a diferença.",
  "Talvez isso mude a forma como você vê as coisas.",
  "O que ninguém vê por trás das câmeras é isso aqui:",
  "Esse é o tipo de coisa que ninguém fala por medo de julgamento.",
  "Uma verdade difícil de engolir, mas necessária.",
  "Se você vive isso, então presta atenção aqui:",
  "Salva isso porque você vai precisar um dia.",
  "Aprendi isso do jeito mais difícil.",
  "Essa dica vale ouro e quase ninguém aplica.",
  "Você vai me agradecer depois por ter visto isso.",
  "Parece bobo, mas mudou tudo pra mim.",
  "Já errei muito até entender isso aqui.",
  "Essa é pra quem pensa em desistir.",
  "Se você trabalha com isso, escuta o que eu vou te dizer:",
  "Esse é o tipo de coisa que pode mudar seu resultado.",
  "Me disseram isso uma vez e nunca mais esqueci.",
  "Só quem já passou por isso vai entender.",
  "Se eu pudesse voltar no tempo, faria isso diferente."
];

export const DEFAULT_SETTINGS = {
  modules: {
    shortScript: true,
    autoEditor: false,
    viralNoFace: true,
  },
  shortScript: {
    name: "Roteiros Ultra-Curtos (8–18s)",
    status: true,
    minLength: 8,
    maxLength: 18,
    variations: 3,
    aggressiveness: "Médio",
    outputs: {
      hook: true,
      title: true,
      script: true,
      caption: true,
      hashtags: true,
    },
    captionTemplate: "{HOOK}\n\n{VALOR_EM_1_FRASE}\n\n{EXEMPLO_RÁPIDO}\n\nCTA: {CTA_CURTA}",
    hashtagsEnabled: true,
    hashtagCount: 6,
    maxTokens: 500,
    rateLimitFree: 5,
    autoSave: true,
  },
  autoEditor: {
    name: "Editor Automático (Estilo CapCut)",
    status: false,
    mode: "Server",
    cutSensitivity: "Medium",
    minCutDuration: 350,
    zoomForce: 35,
    zoomStyle: "Smooth",
    captionStyle: "Highlight Keywords",
    captionFontSize: 7,
    titlePosition: "Top",
    titleStyle: "Large Bold",
    musicStyle: "High-energy",
    volumeNormalize: -6,
    resolution: "1080x1920",
    fps: 30,
    format: "mp4",
  },
  viralNoFace: {
    defaultTitleTemplate: "{N} hábitos proibidos que te mantêm pobre",
    listFormat: "Numerada",
    maxCaptionItems: 40,
    defaultCTA: "Quer mais? Salva e segue para não perder.",
    showRecordingInstructions: true,
    carouselBlock: false,
  },
  plans: {
    free: { scriptDailyLimit: 3, editorEnabled: false, historyLimit: 10 },
    pro: { scriptDailyLimit: -1, editorEnabled: true, historyLimit: 100 }, // -1 = unlimited
  },
  apiKeys: {
    lovableAgentId: "",
    lovableKey: "",
    storageUrl: "",
    stripeKey: "",
    webhookUrl: "",
  },
  accessControl: {
    admin: true,
    productManager: true,
    devOps: true,
    marketing: false,
  }
};