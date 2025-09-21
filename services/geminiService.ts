import { GoogleGenAI } from "@google/genai";
import type { ReportData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateReport = async (query: string): Promise<ReportData> => {
  try {
    const prompt = `
      As an expert research analyst, your task is to investigate the following topic: "${query}".
      
      Instructions:
      1.  Conduct a thorough web search to find 2-3 high-quality, relevant, and credible sources.
      2.  Synthesize the information from these sources to create a comprehensive summary.
      3.  Identify the most important key points.
      4.  Compile a structured report in a single, valid JSON object. Respond with ONLY the JSON object, without any markdown formatting, code fences, or other text.
      
      The JSON object must have the following structure:
      {
        "title": "A concise, engaging title for the report.",
        "summary": "A detailed, well-structured summary of the information found. It should be at least 3-4 paragraphs long.",
        "keyPoints": [
          "A key takeaway or finding.",
          "Another key takeaway or finding.",
          "A third key takeaway or finding."
        ],
        "sources": [
          {
            "title": "Title of the first source",
            "uri": "https://example.com/source1"
          },
          {
            "title": "Title of the second source",
            "uri": "https://example.com/source2"
          }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const responseText = response.text;
    
    if (!responseText) {
        throw new Error("The API returned an empty response. This could be due to a content safety filter.");
    }

    // Sometimes the response might be wrapped in ```json ... ```
    const cleanedJson = responseText.trim().replace(/^```json\s*|```$/g, '');

    const parsedData = JSON.parse(cleanedJson);
    
    // Basic validation
    if (!parsedData.title || !parsedData.summary || !Array.isArray(parsedData.keyPoints) || !Array.isArray(parsedData.sources)) {
      throw new Error("Received malformed data from the API.");
    }
    
    return parsedData as ReportData;

  } catch (error) {
    console.error("Error generating report:", error);
    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse the report from the API response. The format was invalid.");
    }
    if (error instanceof Error && error.message.includes('fetch')) {
         throw new Error("Network error or issue connecting to the Gemini API. Please check your connection and API key.");
    }
    // Re-throw specific, user-friendly messages, otherwise fall back to a generic one.
    if (error instanceof Error && (error.message.includes("API returned an empty response") || error.message.includes("malformed data"))) {
        throw error;
    }
    throw new Error("Failed to generate the research report. The topic may be too sensitive or the API may be temporarily unavailable.");
  }
};