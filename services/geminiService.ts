import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, RiskLevel } from '../types';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeContent = async (content: string): Promise<AnalysisResult> => {
  try {
    const model = "gemini-3-flash-preview";
    
    // Updated prompt for Scyllix persona: Calm, non-judgmental, simple English.
    const prompt = `
      You are Scyllix, a friendly and calm guide who helps people stay safe online.
      Analyze the following text (email, message, or link) to see if it might be tricky or unsafe.

      Content to analyze: "${content}"

      Tone Rules:
      - Be calm and kind.
      - Do NOT use scary words like "malware", "phishing", "trojan", "attack", "hacker", "victim".
      - Instead use words like "tricky", "unsafe", "trying to fool you", "unexpected", "doesn't look right".
      - Keep explanations very simple, like you are talking to a non-tech friend.

      Analyze for:
      - Pressure to act fast (e.g., "pay now").
      - Links that look slightly wrong (typos).
      - Asking for passwords or money.
      - Offers that are too good to be true.
      
      Return a JSON object:
      - riskLevel: "SAFE", "SUSPICIOUS", or "DANGEROUS"
      - summary: A 1-sentence friendly explanation.
      - redFlags: Simple reasons why (e.g., "The link is misspelled", "It creates false urgency").
      - technicalDetails: A simplified "why" (e.g., "This website was made yesterday").
      - educationalTip: A helpful tip for next time.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: {
              type: Type.STRING,
              enum: [RiskLevel.SAFE, RiskLevel.SUSPICIOUS, RiskLevel.DANGEROUS, RiskLevel.UNKNOWN],
            },
            summary: { type: Type.STRING },
            redFlags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            technicalDetails: { type: Type.STRING },
            educationalTip: { type: Type.STRING }
          },
          required: ["riskLevel", "summary", "redFlags", "educationalTip"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response");
    }

    const data = JSON.parse(text);

    return {
      ...data,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error("Analysis failed:", error);
    return {
      riskLevel: RiskLevel.UNKNOWN,
      summary: "We couldn't check this one right now. It's best to wait.",
      redFlags: ["Service unavailable"],
      technicalDetails: "Connection issue.",
      educationalTip: "If you aren't sure, it's safer to not click.",
      timestamp: new Date().toISOString()
    };
  }
};