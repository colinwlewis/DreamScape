import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: API Key must be provided in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenericBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateLandscapeDesign = async (
  imageFile: File,
  userPrompt: string
): Promise<string> => {
  try {
    const base64Data = await fileToGenericBase64(imageFile);
    const mimeType = imageFile.type;

    // We enhance the prompt to ensure the model acts as a landscape architect
    const enhancedPrompt = `
      Act as a professional landscape architect. 
      Transform this backyard/garden image based on the following instruction: "${userPrompt}".
      Keep the house structure and main boundaries consistent, but completely redesign the landscaping elements.
      Ensure the output is photorealistic and high quality.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: enhancedPrompt,
          },
        ],
      },
    });

    // Iterate through parts to find the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
        const parts = candidates[0].content.parts;
        for (const part of parts) {
            if (part.inlineData && part.inlineData.data) {
                // Construct a displayable data URL
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
    }

    throw new Error("No image data found in the response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
