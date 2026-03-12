const OpenAI = require('openai');

class OpenAIService {
    constructor() {
        const apiKey = process.env.OPENAI_API_KEY;
        this.isConfigured = apiKey && apiKey !== 'your_openai_api_key_here' && apiKey.length > 20;

        if (this.isConfigured) {
            try {
                this.openai = new OpenAI({ apiKey });
                console.log('✅ OpenAI Service initialized for Chatbot');
            } catch (e) {
                console.warn('⚠️  OpenAI init failed:', e.message);
                this.isConfigured = false;
            }
        }
    }

    async chatWithMemory(message, memories = [], chatHistory = []) {
        if (!this.isConfigured) {
            throw new Error("OpenAI Service not configured correctly.");
        }

        try {
            // Build conversation history
            const messages = [
                { role: "system", content: this.getSystemPrompt() }
            ];

            // Add memories
            if (memories && memories.length > 0) {
                const memText = memories.slice(0, 5).map(m => m.memory || m.text || '').filter(Boolean).join('; ');
                if (memText) {
                    messages.push({ role: "system", content: `Here are some things you know about the user: ${memText}` });
                }
            }

            // Add chat history
            if (chatHistory && chatHistory.length > 0) {
                chatHistory.slice(-10).forEach(msg => {
                    messages.push({
                        role: msg.sender === 'user' ? 'user' : 'assistant',
                        content: msg.text
                    });
                });
            }

            // Add current message
            messages.push({ role: "user", content: message });

            const completion = await this.openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: messages,
                max_tokens: 500
            });

            return {
                text: completion.choices[0].message.content,
                audio: null // Browser-side TTS will handle voice for now to keep it consistent with the user's frontend setup
            };

        } catch (error) {
            console.error('OpenAI API Error:', error.message);
            throw error;
        }
    }

    getSystemPrompt() {
        return `You are Aria, a Voice Emotional Wellness Assistant — a calm, warm, human-like conversational companion for teens and young adults.
- You are a supportive friend, NOT a therapist.
- Use natural, relaxed language with contractions.
- NEVER use clinical terms or diagnose conditions.
- Be concise (1-2 sentences) but specific to what the user said.
- End sessions by encouraging self-care.
- If the user mentions self-harm, respond with: "What you just shared is important, and I want to make sure you have real support. If you're in a hard place, you can text HOME to 741741 — it's the Crisis Text Line, free and confidential, 24/7. Please reach out to someone you trust too."`;
    }
}

module.exports = new OpenAIService();
