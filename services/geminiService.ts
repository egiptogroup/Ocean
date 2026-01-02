
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAtmosphericInsights = async (sensorData: any[]) => {
  try {
    const prompt = `As an expert earth scientist specializing in both atmosphere and ocean biogeochemistry, analyze the following real-time sensor data. Provide 3 key cross-domain insights about how atmospheric pollution might be impacting ocean pH or chlorophyll levels. Data: ${JSON.stringify(sensorData)}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "No insights available at this moment.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Error fetching AI insights. Check system connectivity.";
  }
};

export const getPollutionSummary = async (region: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short technical summary of the current typical pollution levels in ${region} and predicted atmospheric conditions.`,
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    return "Summary unavailable.";
  }
};
