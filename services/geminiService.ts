
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async createLovelyCollage(
    images: { base64: string, mimeType: string }[],
    name1: string,
    name2: string,
    notes: string
  ): Promise<string> {
    const parts = images.map(img => ({
      inlineData: {
        data: img.base64,
        mimeType: img.mimeType
      }
    }));

    const personalizationPrompt = `
      Create a romantic, wedding-themed artistic collage combining these two people: ${name1} and ${name2}.
      The first person in the photos is ${name1} and the second is ${name2}.
      
      PERSONALIZATION DETAILS:
      - Names to feature: ${name1} & ${name2}
      - Special Message/Theme: ${notes}
      
      REQUIREMENTS:
      - Use an elegant and celebratory background with elements like white silk drapes, delicate white roses, soft candlelight, and subtle gold sparkles.
      - Elegantly integrate the names "${name1} & ${name2}" into the design using beautiful calligraphy or a sophisticated overlay.
      - Subtly weave the essence of the note "${notes}" into the visual theme.
      - Ensure both faces are artistically integrated with a soft, warm, and romantic glow.
      - The composition should feel like a premium wedding photo album or a 'just married' celebration.
      - The output must be a single high-quality generated image.
    `;

    parts.push({
      text: personalizationPrompt
    } as any);

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: parts as any },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
      
      throw new Error("No image was returned from the AI model.");
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
