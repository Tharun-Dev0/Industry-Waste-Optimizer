import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-3-flash-preview";

export const analyzeWasteImage = async (
  imageBase64: string | null,
  textDescription: string
): Promise<AnalysisResult> => {
  
  const systemInstruction = `
    You are an expert Industrial Ecologist and Circular Economy Specialist.
    Your job is to analyze industrial waste inputs (images and/or descriptions) and generate a detailed 3Rs (Reduce, Reuse, Recycle) optimization plan.
    
    You must output REALISTIC industrial data. 
    If the input is vague, infer standard industry practices (e.g., if input is "steel scrap", infer typical alloy compositions).
    
    Focus on:
    1. Identifying the material.
    2. Estimating composition.
    3. Finding high-value 3Rs opportunities (e.g., Cement dust -> Bricks, Slag -> Road base).
    4. Calculating financial projections (Disposal costs vs. Revenue).
    5. Suggesting specific types of partners (e.g., "Local Construction Firms", "3D Printing Filament Manufacturers").
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      wasteType: { type: Type.STRING, description: "Primary classification of the waste" },
      summary: { type: Type.STRING, description: "Executive summary of the analysis" },
      composition: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            value: { type: Type.NUMBER, description: "Percentage 0-100" },
            color: { type: Type.STRING, description: "Hex color code for chart" }
          }
        }
      },
      optimizationPlan: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, enum: ["Reduce", "Reuse", "Recycle"] },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            impactScore: { type: Type.NUMBER, description: "Score 1-100" },
            feasibility: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
            estimatedValue: { type: Type.NUMBER, description: "Estimated USD value generated or saved per year" }
          }
        }
      },
      financials: {
        type: Type.OBJECT,
        properties: {
          currentDisposalCost: { type: Type.NUMBER },
          potentialSavings: { type: Type.NUMBER },
          potentialRevenue: { type: Type.NUMBER },
          netBenefit: { type: Type.NUMBER }
        }
      },
      environmentalImpact: {
        type: Type.OBJECT,
        properties: {
          co2Reduction: { type: Type.NUMBER, description: "Tons of CO2e" },
          landfillDiverted: { type: Type.NUMBER, description: "Tons of waste" }
        }
      },
      partners: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            location: { type: Type.STRING },
            matchScore: { type: Type.NUMBER, description: "0-100" }
          }
        }
      }
    },
    required: ["wasteType", "composition", "optimizationPlan", "financials", "partners"]
  };

  const parts: any[] = [];
  
  if (imageBase64) {
    // Remove data URL prefix if present for the API call
    const cleanBase64 = imageBase64.split(',')[1] || imageBase64;
    parts.push({
      inlineData: {
        mimeType: "image/jpeg", // Assuming JPEG for simplicity, can be dynamic
        data: cleanBase64
      }
    });
  }

  parts.push({
    text: `Analyze this industrial waste. Description/Logs: "${textDescription}". Provide a detailed optimization plan.`
  });

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    } else {
      throw new Error("No response text generated");
    }
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const chatWithIndustrialAgent = async (
  history: {role: string, parts: {text: string}[]}[],
  currentMessage: string,
  contextData: AnalysisResult
): Promise<string> => {
  
  const systemContext = `
    You are an AI assistant for an Industrial Waste Optimization platform.
    The user is looking at a report for: ${contextData.wasteType}.
    
    Context Data:
    - Financial Benefit: $${contextData.financials.netBenefit}
    - Key Strategy: ${contextData.optimizationPlan[0]?.title}
    
    Answer "What-if" scenarios accurately (e.g., "What if production doubles?").
    Use the provided context to give specific numbers.
    Keep answers concise and professional.
  `;

  try {
    const chat = ai.chats.create({
      model: modelId,
      history: history,
      config: {
        systemInstruction: systemContext
      }
    });

    const result = await chat.sendMessage({ message: currentMessage });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "Sorry, I encountered an error processing your request.";
  }
};