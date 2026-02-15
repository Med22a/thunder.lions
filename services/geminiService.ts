
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, Language, DifficultyLevel } from "../types";

// Utilise la clé API fournie via l'environnement pour la sécurité sur Vercel
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (lang: Language) => {
  if (lang === 'ar') {
    return `أنت خبير في الأمن السيبراني في تطبيق "احميني". يجب أن تتحدث باللغة العربية الفصحى حصراً. 
تجنب استعمال رموز الماركداون (مثل ** أو #). 
استعمل الإيموجي في بداية الفقرات. 
يجب أن يكون النص مهنياً، واضحاً، ومقسماً إلى فقرات قصيرة سهلة القراءة.`;
  } else if (lang === 'tn') {
    return `أنت خبير في الأمن السيبراني في تطبيق "احميني". يجب أن تتحدث باللهجة التونسية (الدارجة التونسية) حصراً. 
استعمل كلمات مثل "ثبّت"، "رد بالك"، "باش"، "موش". 
تجنب استعمال رموز الماركداون. 
استعمل الإيموجي لتنظيم النص وجعله قريباً من الشباب التونسي. 
كن عفوياً ومحفزاً في كلامك.`;
  } else {
    return `Tu es un expert en cybersécurité pour l'application "Ahmini". Tu dois t'exprimer exclusivement en français. 
N'utilise PAS de symboles markdown (comme ** ou #). 
Utilise des emojis au début de chaque pensée ou paragraphe. 
Le texte doit être professionnel mais accessible, avec des paragraphes courts et clairs.`;
  }
};

export async function generateQuizQuestions(
  platformNames: string[], 
  lang: Language = 'ar', 
  level: DifficultyLevel = 'beginner'
): Promise<QuizQuestion[]> {
  try {
    const prompt = `Génère 8 questions QCM de niveau ${level} sur la sécurité de : ${platformNames.join(', ')}. 
Toutes les questions, les options et les explications doivent être rédigées dans la langue demandée.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(lang),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.NUMBER },
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.NUMBER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const text = response.text;
    if (text) return JSON.parse(text) as QuizQuestion[];
    throw new Error("Empty response");
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
}

export async function askCyberExpert(question: string, context: string, lang: Language = 'ar') {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: ${context}. Question de l'utilisateur: ${question}. Réponds de manière précise.`,
      config: {
        systemInstruction: getSystemInstruction(lang),
      }
    });
    return response.text || "Erreur de réponse.";
  } catch (error) {
    return "Erreur de connexion avec l'expert.";
  }
}

export async function getPlatformAdvice(platformName: string, lang: Language = 'ar') {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Donne des conseils de sécurité pratiques et spécifiques pour la plateforme : ${platformName}.`,
      config: {
        systemInstruction: getSystemInstruction(lang),
      }
    });
    return response.text || "Conseils non disponibles.";
  } catch (error) {
    return "Erreur lors de la récupération des conseils.";
  }
}

export async function getLegalStepsTunisia(problem: string, lang: Language = 'ar') {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Problème : ${problem}. Tu es un assistant juridique en Tunisie. Cherche et explique les procédures légales réelles en Tunisie pour ce cas précis.`,
      config: {
        systemInstruction: getSystemInstruction(lang),
        tools: [{ googleSearch: {} }]
      }
    });
    return response.text || "Aucune étape trouvée.";
  } catch (error) {
    return "Erreur durant la recherche juridique.";
  }
}
