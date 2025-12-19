
import { GoogleGenAI, Type } from "@google/genai";
import { Movie, SearchResult } from "../types";

const MOVIE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    movies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          year: { type: Type.INTEGER },
          genre: { type: Type.ARRAY, items: { type: Type.STRING } },
          director: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          synopsis: { type: Type.STRING },
          aiInsight: { type: Type.STRING },
          duration: { type: Type.STRING },
          durationMinutes: { type: Type.INTEGER, description: "Total duration in minutes (must be >= 30)" },
          posterPrompt: { type: Type.STRING },
          cast: { type: Type.ARRAY, items: { type: Type.STRING } },
          fileSize: { type: Type.STRING, description: "Estimated file size e.g. '2.4 GB'" },
          seeders: { type: Type.INTEGER, description: "Number of active seeds" },
          assetStatus: { type: Type.STRING, enum: ['CLOUD_SYNCED', 'SEEDING', 'LOCATING'] },
          magnetLink: { type: Type.STRING, description: "Simulation of a magnet hash" },
          videoUrl: { type: Type.STRING, description: "Simulated stream path" },
        },
        required: ["title", "year", "genre", "director", "rating", "synopsis", "durationMinutes", "fileSize", "seeders", "assetStatus"],
      },
    },
    searchContext: { type: Type.STRING },
  },
  required: ["movies", "searchContext"],
};

export const searchMovies = async (query: string): Promise<SearchResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `PERFORM DEEP ASSET CRAWL FOR: "${query}". 
      TARGET: Full-length movie/series files (minimum 30 minutes).
      EXCLUDE: Trailers, teasers, or clips.
      TASK: Locate bit-torrent metadata, peer counts, and cloud-storage status.
      For each asset, calculate a 'Security Rating' (rating 1-10) based on quality.
      Simulate FalconTron Cloud indexing for these assets.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: MOVIE_SCHEMA,
        tools: [{ googleSearch: {} }],
      },
    });

    const result = JSON.parse(response.text || "{}") as SearchResult;
    
    // Ensure we only show long-form content
    result.movies = result.movies.filter(m => m.durationMinutes >= 30);
    
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Peer Discovery Node",
        uri: chunk.web?.uri || ""
      }));

    return { ...result, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("P2P CRAWLER TIMEOUT. ASSET LOCALIZATION FAILED.");
  }
};
