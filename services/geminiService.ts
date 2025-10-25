
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this environment, we assume the key is present.
  console.warn("API_KEY is not set. AI Helper will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateText = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please set up your environment variables.";
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful AI assistant for students. Provide clear, concise, and encouraging answers. Question: ${prompt}`,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating text from Gemini API:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
};
