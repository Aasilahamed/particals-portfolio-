
import { GoogleGenAI, Type } from "@google/genai";

export const generateMagicTheme = async (prompt: string) => {
  try {
    const apiKey = import.meta.env.VITE_API_KEY || '';
    if (!apiKey) console.warn("Vite API Key missing");
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a magical hero title (max 10 chars) and a hex color code that fits the vibe. Prompt: ${prompt}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Magical short name or title" },
            color: { type: Type.STRING, description: "Hex color code starting with #" },
            tagline: { type: Type.STRING, description: "Short magical tagline" }
          },
          required: ["title", "color", "tagline"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("API returned empty content");

    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Gemini Error:", error);
    return { title: "MAGIC", color: "#00d2ff", tagline: "Something went wrong, but the magic remains." };
  }
};
