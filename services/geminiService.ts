import { GoogleGenAI, Type } from "@google/genai";
import { EnhancedPromptsResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        prompts: {
            type: Type.ARRAY,
            description: "A list of 3 to 5 enhanced, creative, and detailed prompts.",
            items: {
                type: Type.STRING,
            },
        },
    },
    required: ["prompts"],
};

export const enhancePrompt = async (userInput: string): Promise<string[]> => {
    try {
        const systemInstruction = `You are an expert prompt engineer for generative AI. Your task is to take a user's simple prompt and transform it into 3 distinct, highly effective, and detailed prompts.
        For each new prompt, add elements to make it more powerful, such as:
        1.  **Persona:** Assign a specific role to the AI (e.g., 'Act as a world-class travel blogger...').
        2.  **Context:** Provide background information or the scenario.
        3.  **Task:** Clearly define the specific action the AI should take.
        4.  **Format:** Specify the desired output format (e.g., 'in a JSON array', 'as a markdown table', 'in a witty, informal tone').
        5.  **Constraints:** Add limitations or rules (e.g., 'use simple language', 'no longer than 200 words').
        
        Do not just rephrase the prompt. Substantially add detail and context to create powerful and creative new prompts.
        Return the result as a JSON object following the provided schema.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `User's prompt: "${userInput}"`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8,
                topP: 0.9,
            },
        });

        const jsonText = response.text.trim();
        const parsedResponse: EnhancedPromptsResponse = JSON.parse(jsonText);
        
        if (!parsedResponse.prompts || !Array.isArray(parsedResponse.prompts)) {
            throw new Error("Invalid response format from API.");
        }

        return parsedResponse.prompts;

    } catch (error) {
        console.error("Error enhancing prompt:", error);
        throw new Error("Failed to communicate with the AI model. Please check your connection and API key.");
    }
};
