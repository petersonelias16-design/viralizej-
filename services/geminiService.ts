import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ViralContent, VideoViralResult, ShortScriptContent, AiEditorResult } from "../types";
import { VIRAL_HOOKS } from "../constants";

const apiKey = process.env.API_KEY || '';

// Initialize client only if key exists to avoid immediate crash, check in function
const ai = new GoogleGenAI({ apiKey });

const contentSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      hook: {
        type: Type.STRING,
        description: "A powerful hook to grab attention in the first 3 seconds.",
      },
      title: {
        type: Type.STRING,
        description: "The text overlay title that appears on the video cover.",
      },
      caption: {
        type: Type.STRING,
        description: "Optimized caption for Instagram with hashtags.",
      },
      scriptGuide: {
        type: Type.STRING,
        description: "Step-by-step visual or spoken guide for an 8-15 second video.",
      },
    },
    required: ["hook", "title", "caption", "scriptGuide"],
  },
};

const videoContentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    screenTitle: {
      type: Type.STRING,
      description: "O Título que vai ficar na tela durante todo o vídeo. Deve ser curto e usar palavras virais (Proibidas, Secretos, Preguiçosos, etc).",
    },
    viralHook: {
      type: Type.STRING,
      description: "O Gancho selecionado da lista fornecida.",
    },
    captionList: {
      type: Type.STRING,
      description: "A legenda completa que gera valor (dicas/passos/verdades) sobre o nicho.",
    },
    hashtags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Lista de 10 a 15 hashtags relevantes e populares para o nicho.",
    },
  },
  required: ["screenTitle", "viralHook", "captionList", "hashtags"],
};

const shortScriptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    spokenScript: {
      type: Type.STRING,
      description: "Roteiro falado curto e impactante (locução ou fala direta), encaixando em 8-18 segundos.",
    },
    onScreenText: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Lista de 1 a 3 frases curtas e impactantes para aparecer escritas na tela durante o vídeo.",
    },
    editingInstructions: {
      type: Type.STRING,
      description: "Diretrizes breves de edição (cortes, B-roll, ritmo) focadas em retenção rápida.",
    },
    caption: {
      type: Type.STRING,
      description: "Legenda magnética seguindo a estrutura viral (Gancho + Valor + CTA).",
    },
    hashtags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Lista de 6 a 10 hashtags relevantes para o nicho.",
    },
  },
  required: ["spokenScript", "onScreenText", "editingInstructions", "caption", "hashtags"],
};

const aiEditorSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    editingTimeline: { type: Type.STRING, description: "Timeline passo a passo (segundo a segundo)." },
    automaticCuts: { type: Type.STRING, description: "Instruções de onde cortar, acelerar ou estabilizar." },
    dynamicZoom: { type: Type.STRING, description: "Instruções de zoom (in, out, punch, pan)." },
    onScreenTitle: { type: Type.STRING, description: "Título forte para o topo do vídeo." },
    captionsStyle: { type: Type.STRING, description: "Estilo da legenda automática (shorts-style)." },
    backgroundFootage: { type: Type.STRING, description: "Sugestão de categorias de B-roll." },
    audioTrack: { type: Type.STRING, description: "Estilo de trilha sonora recomendada." },
    finalCTA: { type: Type.STRING, description: "Overlay de CTA final." },
  },
  required: ["editingTimeline", "automaticCuts", "dynamicZoom", "onScreenTitle", "captionsStyle", "backgroundFootage", "audioTrack", "finalCTA"]
};

// Helper to convert file to base64 for Gemini
async function fileToGenerativePart(file: File): Promise<{ inlineData: { data: string; mimeType: string } }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const generateViralContent = async (
  niche: string,
  topic: string,
  tone: string
): Promise<ViralContent[]> => {
  if (!apiKey) {
    throw new Error("API Key not found. Please set process.env.API_KEY.");
  }

  const prompt = `
    Você é o "Viraliza Já", um estrategista expert em Instagram Reels no Brasil.
    
    OBJETIVO: Criar 3 variações de conteúdo ALTAMENTE VIRAL para um vídeo curto (8 a 15 segundos).
    
    PARÂMETROS:
    - Nicho: ${niche}
    - Tópico: ${topic}
    - Tom de Voz: ${tone}
    
    REGRAS OBRIGATÓRIAS:
    1. O Hook (gancho) deve ser impossível de ignorar.
    2. O Título deve ser curto, legível e impactante.
    3. A Legenda deve ter CTA (Chamada para ação) no final.
    4. O Roteiro deve ser visual, simples e não exigir que a pessoa fale muito (foco em transições ou texto na tela).
    5. Idioma: Português do Brasil (PT-BR).
    
    Gere 3 opções distintas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: contentSchema,
        temperature: 0.8, // Slightly creative for variations
        topK: 40,
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No content generated.");
    }

    const data = JSON.parse(jsonText) as ViralContent[];
    return data;

  } catch (error) {
    console.error("Gemini generation error:", error);
    throw error;
  }
};

export const generateVideoViralContent = async (
  file: File,
  topic: string,
  tone: string,
  keywords: string
): Promise<Omit<VideoViralResult, 'id' | 'timestamp'>> => {
  if (!apiKey) {
    throw new Error("API Key not found.");
  }

  const videoPart = await fileToGenerativePart(file);
  const availableHooks = VIRAL_HOOKS.join("\n");

  const prompt = `
    ESTRATÉGIA: "Viraliza Sem Aparecer" (Método Preguiçoso).
    
    INPUT DO USUÁRIO:
    - Tópico/Nicho do vídeo: ${topic}
    - Tom de Voz desejado: ${tone}
    - Palavras-chave obrigatórias: ${keywords}
    - O usuário enviou um vídeo de fundo (analise-o visualmente para sugerir hashtags contextuais).

    TAREFA:
    1. ESCOLHER UM GANCHO: Selecione o gancho MAIS ADEQUADO da lista abaixo para introduzir o tópico "${topic}".
    
    LISTA DE GANCHOS PERMITIDOS (Use EXATAMENTE um destes):
    ${availableHooks}

    2. CRIAR O TÍTULO DA TELA (Bloco 1):
    - Este texto ficará fixo na tela durante todo o vídeo (8-15s).
    - Use palavras gatilho como: "Proibido", "Segredo", "Preguiçoso", "Silencioso", "A verdade".
    - Deve complementar o gancho escolhido e incluir as palavras-chave se fizer sentido.

    3. CRIAR A LEGENDA DE VALOR (Bloco 3):
    - Adote o Tom de Voz: ${tone}.
    - A legenda deve entregar o valor prometido no título.
    - Formato: Lista ou parágrafos curtos e diretos.
    - Finalize com um CTA forte.

    4. HASHTAGS:
    - Analise visualmente o vídeo (frames) e o tópico.
    - Gere 10-15 hashtags misturando o nicho e o conteúdo visual do vídeo.

    SAÍDA JSON (4 Blocos):
    screenTitle, viralHook, captionList, hashtags
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [videoPart, { text: prompt }]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: videoContentSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No content generated");

    return JSON.parse(jsonText) as Omit<VideoViralResult, 'id' | 'timestamp'>;
  } catch (error) {
    console.error("Gemini video generation error:", error);
    throw error;
  }
};

export const generateShortScript = async (
  niche: string,
  promise: string
): Promise<ShortScriptContent> => {
  if (!apiKey) {
    throw new Error("API Key not found.");
  }

  const prompt = `
    Você é uma IA especialista em criar roteiros de vídeo viral ULTRA-CURTOS (8 a 18 segundos).
    Seu objetivo é criar um roteiro altamente engajador para o Instagram Reels / TikTok.
    A saída deve ser 100% em Português do Brasil.

    INPUTS:
    - Nicho: ${niche}
    - Promessa/Valor do Vídeo: ${promise}

    TAREFA:
    Gere um roteiro completo de 8-18 segundos seguindo estritamente a estrutura viral.

    SAÍDA JSON OBRIGATÓRIA (Use os campos exatos):
    1. spokenScript: O texto falado (locução) ou fala para a câmera. Deve ser extremamente conciso, cabendo em 18s. Use linguagem simples e direta.
    2. onScreenText: Lista de 1 a 3 frases curtas (punchlines) para aparecer na tela durante o vídeo para prender a atenção visual.
    3. editingInstructions: Diretrizes breves de edição (cortes, B-roll, ritmo) focadas em retenção rápida.
    4. caption: Uma legenda magnética seguindo a estrutura viral (Gancho + Valor + CTA).
    5. hashtags: 6 a 10 hashtags relevantes para o nicho.

    REGRAS DE OURO:
    - Mantenha tudo extremamente conciso.
    - Use estruturas "scannable" e de alta retenção.
    - Evite palavras complexas.
    - O foco é viralização rápida.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: shortScriptSchema,
        temperature: 0.75,
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No content generated");

    return JSON.parse(jsonText) as ShortScriptContent;
  } catch (error) {
    console.error("Gemini short script generation error:", error);
    throw error;
  }
};

export const generateAiEditorPlan = async (
  niche: string,
  topic: string,
  title: string
): Promise<AiEditorResult['content']> => {
  if (!apiKey) {
    throw new Error("API Key not found.");
  }

  const prompt = `
    Você é um editor de vídeo IA para conteúdo curto (Shorts/Reels).
    Sua saída deve ser 100% em Português do Brasil.

    INPUTS:
    - Nicho: ${niche}
    - Tópico: ${topic}
    - Título/Frase Principal: ${title}

    TAREFA:
    Gere um pacote completo de planejamento de edição automática para um vídeo de 8 a 18 segundos.

    SAÍDA JSON (Campos obrigatórios):
    1. editingTimeline: Descrição passo a passo da linha do tempo.
    2. automaticCuts: Onde cortar, acelerar ou estabilizar.
    3. dynamicZoom: Instruções de zoom (in, out, punch, pan).
    4. onScreenTitle: Título chamativo para o topo.
    5. captionsStyle: Estilo da legenda (destaque de palavras-chave).
    6. backgroundFootage: Sugestão de B-roll.
    7. recommendedAudio: Estilo de trilha sonora.
    8. finalCTA: Texto para overlay final.

    Seja direto e técnico nas instruções de edição.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: aiEditorSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No content generated");

    return JSON.parse(jsonText) as AiEditorResult['content'];
  } catch (error) {
    console.error("Gemini AI Editor generation error:", error);
    throw error;
  }
};