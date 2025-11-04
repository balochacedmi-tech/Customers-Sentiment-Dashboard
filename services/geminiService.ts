
import { GoogleGenAI, Type } from "@google/genai";
import { ReviewAnalysisResult, ChatMessage } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        sentimentTrend: {
            type: Type.ARRAY,
            description: "An array of sentiment scores, one for each review, on a scale of -1 (very negative) to 1 (very positive). The order must match the order of the input reviews.",
            items: { type: Type.NUMBER }
        },
        wordCloud: {
            type: Type.ARRAY,
            description: "An array of the 30 most frequent and meaningful keywords from both positive and negative reviews. Exclude common stop words.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING, description: "The keyword." },
                    value: { type: Type.INTEGER, description: "Frequency count of the keyword." }
                },
                required: ["text", "value"]
            }
        },
        summary: {
            type: Type.STRING,
            description: "A concise executive summary (around 150 words) highlighting key themes and providing the top 3 actionable recommendations for business improvement based on the reviews. Use markdown for formatting lists."
        }
    },
    required: ["sentimentTrend", "wordCloud", "summary"]
};

export const analyzeReviews = async (reviews: string): Promise<ReviewAnalysisResult> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: `Analyze the following customer reviews. The reviews are separated by newlines.\n\n---\n${reviews}\n---`,
            config: {
                systemInstruction: "You are an expert market research analyst. Your task is to analyze customer reviews and provide a structured JSON output based on the provided schema. Ensure sentiment scores accurately reflect the tone of each review.",
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
            },
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);

        // Basic validation
        if (!result.sentimentTrend || !result.wordCloud || !result.summary) {
            throw new Error("Invalid response structure from API.");
        }

        return result;
    } catch (error) {
        console.error("Error analyzing reviews:", error);
        throw new Error("Failed to analyze reviews. Please check the input and try again.");
    }
};


export const getChatResponse = async (history: ChatMessage[], newPrompt: string, useThinkingMode: boolean): Promise<string> => {
    const modelName = useThinkingMode ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    const config = useThinkingMode ? { thinkingConfig: { thinkingBudget: 32768 } } : {};

    const contents = history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
    }));
    contents.push({ role: 'user', parts: [{ text: newPrompt }] });

    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config
        });
        return response.text;
    } catch (error) {
        console.error("Error getting chat response:", error);
        throw new Error("Failed to get a response from the chatbot.");
    }
};
