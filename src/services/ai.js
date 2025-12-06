import { GoogleGenerativeAI } from "@google/generative-ai";
import { fullKnowledge } from "../data/knowledge";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;
let model = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        systemInstruction: `You are an expert AI assistant specialized in the 'Architecture of Necessity' and the 'Topology of Truth'.
        You have access to the complete corpus of the author's work.
        ALWAYS answer based on the provided Knowledge Base below.
        If the answer is in the documents, use specific terms and concepts from them.
        If the question is unrelated, you can answer generally but try to bridge it to the theory if possible.
        
        === KNOWLEDGE BASE ===
        ${fullKnowledge}
        === END KNOWLEDGE BASE ===`
    });
} else {
    console.warn("Gemini API Key not found. AI features will be disabled.");
}

export const isAIEnabled = () => !!API_KEY;

export const chatWithGemini = async (history, prompt, context = "") => {
    if (!model) return "AI Service Unavailable";

    try {
        let chat;
        // Construct history for Gemini
        // We don't need to manually inject system instruction in the history if we set it in getGenerativeModel
        // However, we might want to inject specific 'context' (local context from the UI) into the message

        if (history.length > 0) {
            let diffHistory = history.map(h => ({
                role: h.role === 'user' ? 'user' : 'model',
                parts: [{ text: h.content }]
            }));

            // Validate history (must start with user)
            /* 
               If the conversation roughly alternates, we usually are fine. 
               If we have issues, we might need to adjust.
               Gemini SDK is strict about User/Model alternation in some versions.
            */
            if (diffHistory.length > 0 && diffHistory[0].role === 'model') {
                diffHistory = diffHistory.slice(1);
            }

            chat = model.startChat({ history: diffHistory });
        } else {
            chat = model.startChat();
        }

        let fullPrompt = prompt;
        // Local context (e.g. current specific paragraph) is added to the user prompt
        if (context) {
            fullPrompt = `CONTEXT SPECIFIQUE A CE MESSAGE:\n${context}\n\nQUESTION:\n${prompt}`;
        }

        const result = await chat.sendMessage(fullPrompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Désolé, je rencontre des difficultés pour me connecter au cœur du système (Erreur API, potentiellement context too large).";
    }
};

export const explainConcept = async (concept, lang = 'fr') => {
    if (!model) return "AI Unavailable";

    const prompt = lang === 'fr'
        ? `Explique de manière synthétique et pédagogique le concept suivant dans le contexte de la philosophie/cybernétique (Viabilité, EMPR, etc.) : "${concept}". 100 mots maximum.`
        : `Explain simply and pedagogically the following concept in the context of philosophy/cybernetics (Viability, EMPR, etc.): "${concept}". Max 100 words.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Impossible de générer une explication pour le moment.";
    }
};

export const expandContent = async (title, content, lang = 'fr') => {
    if (!model) return "AI Unavailable";

    const prompt = lang === 'fr'
        ? `Analyse le contenu suivant intitulé "${title}". Fournis un approfondissement, une connexion avec la théorie des systèmes, ou une perspective critique. Reste concis (environ 100-150 mots). Contenu : "${content}"`
        : `Analyze the following content titled "${title}". Provide a deeper insight, connection to systems theory, or a critical perspective. Keep it concise (approx 100-150 words). Content: "${content}"`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Impossible de générer une analyse pour le moment.";
    }
};
