
import { GoogleGenAI, Type } from "@google/genai";
import { TOP_LEVEL_PROMPT, KNOWLEDGE_BASE } from "../constants";
import { RagResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const queryRAG = async (query: string): Promise<RagResponse> => {
  // 1. Basic Retrieval (Simulated Vector Search)
  const queryLower = query.toLowerCase();
  const relevantDocs = KNOWLEDGE_BASE.filter(doc => 
    queryLower.includes(doc.category.toLowerCase()) || 
    doc.text.toLowerCase().split(' ').some(word => word.length > 4 && queryLower.includes(word.toLowerCase()))
  );

  const context = relevantDocs.length > 0 
    ? relevantDocs.map(d => `Source: ${d.source}\nContent: ${d.text}`).join('\n\n')
    : "No direct internal documentation found for this specific query.";

  // 2. Generate Content
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context:\n${context}\n\nUser Request: ${query}`,
      config: {
        systemInstruction: TOP_LEVEL_PROMPT,
        temperature: 0.1, // Near-zero temperature for maximum adherence to constraints
      },
    });

    const text = response.text || "I was unable to process this request.";
    
    // Use retrieved sources as citations
    const citations = Array.from(new Set(relevantDocs.map(d => d.source)));
    
    return {
      answer: text.trim(),
      citations: citations,
      confidenceScore: relevantDocs.length > 0 ? 0.98 : 0.70,
    };
  } catch (error) {
    console.error("Gemini RAG Error:", error);
    return {
      answer: "An error occurred while communicating with the AI. Please verify your API key and try again.",
      citations: [],
      confidenceScore: 0,
    };
  }
};
