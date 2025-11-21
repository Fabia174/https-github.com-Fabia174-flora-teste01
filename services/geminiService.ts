import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing.");
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    if (!chatSession) {
      initializeChat();
    }

    if (!chatSession) {
       throw new Error("Failed to initialize chat session");
    }

    const response = await chatSession.sendMessage({
      message: message
    });

    return response.text || "Desculpe, não consegui processar sua resposta. Podemos tentar novamente?";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Ocorreu um erro ao conectar com o servidor de IA. Por favor, verifique sua conexão ou tente mais tarde.";
  }
};