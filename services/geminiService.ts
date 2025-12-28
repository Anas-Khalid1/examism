
import { GoogleGenAI } from "@google/genai";

export async function getDashboardAnalysis(data: any) {
  // Fix: Use process.env.API_KEY directly as a named parameter as per @google/genai guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a world-class financial analyst, provide a brief, insightful analysis of this dashboard data.
    Focus on key highlights, potential risks, and areas for improvement.
    Data Summary:
    - Total Revenue: Rs. 50,000
    - Total Profit: Rs. 50,000
    - Net Margin: 34.4%
    - Agent Count: 84
    - Vouchers Sold: 15,429
    
    Format your response in concise bullet points.
  `;

  try {
    // Fix: Access response.text as a property, which is correct for @google/genai GenerateContentResponse
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return "Failed to generate AI analysis. Please check your connection and try again.";
  }
}
