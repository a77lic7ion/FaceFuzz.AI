
import { GoogleGenAI } from "@google/genai";
import { GEMINI_FLASH_IMAGE_MODEL, GEMINI_PRO_ANALYSIS_MODEL } from "../constants";

// Helper to strip data:image/xyz;base64, prefix
const cleanBase64 = (dataUrl: string) => {
  return dataUrl.split(',')[1];
};

const getMimeType = (dataUrl: string) => {
  return dataUrl.substring(dataUrl.indexOf(':') + 1, dataUrl.indexOf(';'));
};

// Ensure we have a fresh instance
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Edits an image using Gemini 2.5 Flash Image (Nano Banana)
 * Can accept a reference image to copy style from.
 * Can accept a mask image to limit the edit area.
 */
export const editImageWithBeard = async (
  imageDataUrl: string, 
  prompt: string, 
  referenceImageUrl?: string,
  maskDataUrl?: string
): Promise<string> => {
  const ai = getAI();
  const base64Data = cleanBase64(imageDataUrl);
  const mimeType = getMimeType(imageDataUrl);

  const parts: any[] = [
    {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    }
  ];

  let instruction = prompt;

  // If a reference image is provided, add it and update prompt
  if (referenceImageUrl) {
    const refBase64 = cleanBase64(referenceImageUrl);
    const refMime = getMimeType(referenceImageUrl);
    parts.push({
      inlineData: {
        data: refBase64,
        mimeType: refMime
      }
    });
    instruction = `Look at the facial hair style in the second image provided. Apply that exact facial hair style to the person in the first image. ${instruction}`;
  }

  // If a mask image is provided, add it and update prompt
  if (maskDataUrl) {
    const maskBase64 = cleanBase64(maskDataUrl);
    const maskMime = getMimeType(maskDataUrl);
    parts.push({
        inlineData: {
            data: maskBase64,
            mimeType: maskMime
        }
    });
    instruction += " A mask image has been provided (white pixels = edit area, black pixels = keep original). Strictly limit your changes to the areas highlighted by the white pixels in the mask.";
  }

  parts.push({
    text: `${instruction} Keep the face realistic and lighting consistent with the original photo. Output only the modified image.`,
  });

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_FLASH_IMAGE_MODEL,
      contents: {
        parts: parts,
      },
    });

    // Extract image from response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated in response");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};

/**
 * Analyzes the image using Gemini 3 Pro Preview
 */
export const analyzeFace = async (imageDataUrl: string): Promise<string> => {
  const ai = getAI();
  const base64Data = cleanBase64(imageDataUrl);
  const mimeType = getMimeType(imageDataUrl);

  const prompt = `Analyze this image of a person's face. 
  1. Identify their face shape (e.g., Oval, Square, Round).
  2. Estimate their age range.
  3. Suggest the best beard style that suits their face shape.
  
  Provide the answer in a concise format.`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_PRO_ANALYSIS_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
    });
    
    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Error analyzing face:", error);
    throw error;
  }
};
