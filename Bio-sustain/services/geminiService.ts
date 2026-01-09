
import { GoogleGenAI, Type } from "@google/genai";
import { MicrobeAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeMicrobe(microbeData: Record<string, any>): Promise<MicrobeAnalysis> {
  const name = microbeData.microbe_name || microbeData.name || "Unknown Specimen";
  
  const prompt = `
    Role: Senior Science Educator & Researcher.
    Task: Analyze this microbe: "${name}".
    Context Data: ${JSON.stringify(microbeData)}.

    Requirements:
    1. Tone: Clear, attractive, and easy for students and teachers to understand.
    2. Description: A friendly 2-sentence summary of what this microbe is known for.
    3. Yields: Identify 3 useful products this microbe can create. 
       - 'whatIsThis': Explain what the product is in very simple terms (no jargon).
       - 'howItsUsed': Give a real-world example.
       - 'potentialScore': A number from 1-100 representing how well it can be produced.
    4. Environmental Impact: 
       - 'ecoScore': 1-100 (Higher is better for the planet).
       - 'greenTip': One simple way to make growing this microbe better for the Earth.
    5. Optimization: 3 easy "Lab Tips" (Action and Why).
    6. Simulated Growth: 8 data points (Time: "0h", "6h"... to "42h") showing a typical growth curve for this type of organism.
    
    IMPORTANT: Do not use the word "Biotechnology". Use "Microbiology" or "Science".
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          microbeName: { type: Type.STRING },
          generalDescription: { type: Type.STRING },
          labObservations: { type: Type.STRING },
          yields: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                whatIsThis: { type: Type.STRING },
                howItsUsed: { type: Type.STRING },
                potentialScore: { type: Type.NUMBER },
                marketValue: { type: Type.STRING }
              },
              required: ["name", "whatIsThis", "howItsUsed", "potentialScore", "marketValue"]
            }
          },
          environmentalImpact: {
            type: Type.OBJECT,
            properties: {
              carbonLevel: { type: Type.STRING },
              waterUsage: { type: Type.STRING },
              ecoScore: { type: Type.NUMBER },
              greenTip: { type: Type.STRING }
            },
            required: ["carbonLevel", "waterUsage", "ecoScore", "greenTip"]
          },
          optimizationTips: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                focus: { type: Type.STRING },
                action: { type: Type.STRING },
                whyItWorks: { type: Type.STRING }
              },
              required: ["focus", "action", "whyItWorks"]
            }
          },
          simulatedGrowth: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                density: { type: Type.NUMBER }
              },
              required: ["time", "density"]
            }
          }
        },
        required: ["microbeName", "generalDescription", "yields", "environmentalImpact", "optimizationTips", "simulatedGrowth"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim()) as MicrobeAnalysis;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw new Error("Could not complete the analysis. Please check your CSV format.");
  }
}
