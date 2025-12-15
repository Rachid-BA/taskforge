import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface AITaskResponse {
  description: string;
  subtasks: string[];
  prioritySuggestion: 'Low' | 'Medium' | 'High';
  tags: string[];
}

export const generateTaskDetails = async (title: string): Promise<AITaskResponse | null> => {
  if (!process.env.API_KEY) {
      console.warn("API Key not found for Gemini");
      return null;
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert project manager. I have a task titled: "${title}". 
      Analyze the task and provide:
      1. A professional, concise description (max 2 sentences).
      2. A list of 3-5 actionable subtasks.
      3. A priority suggestion (Low, Medium, or High).
      4. A list of 2-4 relevant category tags (e.g., "Design", "Dev", "Bug", "Marketing").`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            subtasks: { 
              type: Type.ARRAY,
              items: { type: Type.STRING } 
            },
            prioritySuggestion: { 
              type: Type.STRING, 
              enum: ['Low', 'Medium', 'High'] 
            },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ['description', 'subtasks', 'prioritySuggestion', 'tags']
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as AITaskResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};