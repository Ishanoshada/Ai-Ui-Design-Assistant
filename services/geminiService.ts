import { GoogleGenAI, Type } from "@google/genai";
import type { UIDesignRequest, UIDesignIdea, GeminiResponseSchema, Platform } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateDesignDetails = async (request: UIDesignRequest): Promise<GeminiResponseSchema> => {
    const { componentType, designStyle, customPrompt, platform, isSuggestion } = request;

    const prompt = `
    You are an expert full-stack development assistant, specializing in both UI/UX design and backend architecture. Your task is to generate a complete concept for a software feature, including UI design, backend models, API routes, and suggestions for related pages.

    The design should be for a ${platform === 'App' ? 'mobile application' : 'website'}.

    Based on the following user request, provide a response in JSON format.
    - Component Type: ${componentType}
    - Design Style: ${designStyle}
    - User Notes: ${customPrompt || 'None'}

    The JSON response must follow this exact schema.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        description: {
                            type: Type.STRING,
                            description: isSuggestion
                                ? `A brief, one-paragraph summary of the UI design for a ${platform}. Focus on the main purpose and key elements.`
                                : `A detailed, multi-paragraph description of the UI design for a ${platform}. Cover layout, color palette, typography, key interactive elements, and overall aesthetic. Be specific and inspiring.`,
                        },
                        imagePrompt: {
                            type: Type.STRING,
                            description: `A highly descriptive, professional prompt for an AI image generator to create a high-fidelity UI/UX mockup. The prompt should be very specific about the visual elements, layout, color scheme, typography, and overall aesthetic. Emphasize keywords like 'UI design', 'UX', 'wireframe', 'mockup', 'Figma', 'Dribbble', 'Behance', 'minimalist', 'clean interface', 'user-friendly'. The output must be a digital screen mockup, not a photograph of a device. The prompt should generate a ${platform === 'App' ? 'full-screen mobile app UI, in portrait orientation' : 'full-page website UI, in landscape orientation'}.`,
                        },
                        databaseModel: {
                            type: Type.STRING,
                            description: isSuggestion
                                ? "Return an empty string."
                                : "A detailed database schema to support this UI component, formatted as plain text. Describe tables, columns with their data types (e.g., id INT, name VARCHAR(255), created_at TIMESTAMP), and basic relationships (e.g., user_id FOREIGN KEY). For example: 'users(id, username, email, password_hash)\\nposts(id, user_id, content, created_at)'.",
                        },
                        apiRoutes: {
                            type: Type.STRING,
                            description: isSuggestion
                                ? "Return an empty string."
                                : "A list of necessary RESTful API endpoints, formatted as plain text. For each route, specify the HTTP method, the path, and a brief description of its purpose. For example: 'GET /api/users/:id - Fetches user profile data.\\nPOST /api/posts - Creates a new post.'",
                        },
                        backendNotes: {
                            type: Type.STRING,
                            description: isSuggestion
                                ? "Return an empty string."
                                : "A few bullet points of general backend considerations, formatted as plain text. This could include notes on authentication (e.g., 'JWT required for post creation'), data validation, or potential business logic.",
                        },
                        pageSuggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: isSuggestion
                                ? `Return an empty array. Do not suggest more pages.`
                                : `Based on the generated component, suggest 3-5 other relevant pages or components for this ${platform}. For example, if the component is a 'Login Page', suggest 'Dashboard', 'User Profile', 'Settings', etc. Return as an array of strings.`
                        },
                        accessibilityNotes: {
                            type: Type.STRING,
                            description: isSuggestion
                                ? "Return an empty string."
                                : "A bulleted list of 3-5 key accessibility (a11y) considerations for this UI component, formatted as plain text. Focus on actionable advice regarding color contrast, keyboard navigation, ARIA roles, semantic HTML, and focus states. For example: '- Ensure all text has a contrast ratio of at least 4.5:1 against its background.'"
                        }
                    },
                    required: ["description", "imagePrompt", "databaseModel", "apiRoutes", "backendNotes", "pageSuggestions", "accessibilityNotes"],
                },
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating design details:", error);
        throw new Error("Failed to get design concept from AI.");
    }
};

const generateImage = async (prompt: string, platform: Platform): Promise<string> => {
    try {
        const enhancedPrompt = `${prompt}, professional UI/UX design for a ${platform}, high-fidelity mockup, trending on Behance, trending on Dribbble, Figma design, clean interface, modern aesthetic, user-friendly, 8k`;

        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: enhancedPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: platform === 'App' ? '9:16' : '16:9',
            },
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("Image generation returned no images.");
        }
        
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate UI image.");
    }
};

export const generateUIDesign = async (request: UIDesignRequest): Promise<UIDesignIdea> => {
    const { description, imagePrompt, databaseModel, apiRoutes, backendNotes, pageSuggestions, accessibilityNotes } = await generateDesignDetails(request);
    const imageUrl = await generateImage(imagePrompt, request.platform);
    
    return { 
        description, 
        imageUrl, 
        platform: request.platform,
        databaseModel,
        apiRoutes,
        backendNotes,
        pageSuggestions,
        accessibilityNotes,
    };
};