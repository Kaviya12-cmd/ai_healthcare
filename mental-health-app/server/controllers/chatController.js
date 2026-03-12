const ChatHistory = require('../models/ChatHistory');
const MusicPreference = require('../models/MusicPreference');
const mem0Service = require('../services/mem0Service');
const openaiService = require('../services/openaiService');
const geminiService = require('../services/geminiService');
const supabaseService = require('../services/supabaseService');

// ── Crisis Keywords ──────────────────────────
const CRISIS_KEYWORDS = [
    'kill myself', 'end it all', 'want to die', 'harm myself', 'hurt myself',
    'hurting myself', 'thought about hurting', 'thinking about hurting',
    'overdose', 'don\'t want to be here', 'not want to live', 'suicid'
];

const CRISIS_RESPONSE = `I'm pausing here because what you just shared really matters, and so do you.\n\nWhat you just shared is important, and I want to make sure you have real support. If you're in a hard place, you can text HOME to 741741 — it's the Crisis Text Line, free and confidential, 24/7. Please reach out to someone you trust too.\n\nYou are not alone. I'm right here with you.`;

// @desc    Send message to chatbot (VEWA — Voice Emotional Wellness Assistant)
// @route   POST /api/chat
// @access  Private
const chat = async (req, res) => {
    try {
        const { message, context, chatHistory: clientHistory } = req.body;
        const userId = req.user._id.toString();

        if (!message || !message.trim()) {
            return res.status(400).json({ response: "I didn't catch that — could you say it again?", audio: null });
        }

        // ── 1. Crisis Detection — Highest Priority ───────────────────────────
        const msgLower = message.toLowerCase();
        if (CRISIS_KEYWORDS.some(k => msgLower.includes(k))) {
            return res.json({ response: CRISIS_RESPONSE, audio: null, context: null });
        }

        // ── 2. Load chat history + memories (parallel) ───────────────────────
        let [historyDoc, memories] = await Promise.all([
            ChatHistory.findOne({ user: req.user._id }),
            mem0Service.getMemories(userId)
        ]);

        // ── Supabase Recovery Fallback ──
        // If no MongoDB history, try to recover from Supabase
        if (!historyDoc) {
            const recovered = await supabaseService.recoverHistory(userId);
            if (recovered) {
                console.log(`📦 History recovered from Supabase for user ${userId}`);
                historyDoc = new ChatHistory({ user: req.user._id, messages: recovered });
            }
        }

        // Use client-provided history if available (more up-to-date), else DB history
        const chatHistory = (clientHistory && clientHistory.length > 0)
            ? clientHistory
            : (historyDoc ? historyDoc.messages : []);


        // ── 3. Music preference flow ─────────────────────────────────────────
        if (context && context.type === 'collecting_music_pref') {
            const pref = new MusicPreference({
                user: req.user._id,
                genre: 'unknown',
                mood: message,
                searchQuery: `${message} music`
            });
            await pref.save();
            const searchLink = `https://www.youtube.com/results?search_query=${encodeURIComponent(message + ' music relaxation ad-free')}`;
            const responseText = `Nice choice. ${message} music can really shift the mood. Here's a playlist to get you started: ${searchLink}\n\nI'd recommend a long mix so you can just relax into it without interruptions. 🎵`;
            return res.json({ response: responseText, context: null, audio: null });
        }

        // ── 4. Generate response — Try Gemini first, fallback to OpenAI/Local ────
        let botResponse;
        let audioData = null;
        let suggestedAction = null;

        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('yoga') || lowerMsg.includes('exercise') || lowerMsg.includes('stretch') || lowerMsg.includes('asana')) {
            suggestedAction = { type: 'link', label: '🧘 Start Daily Yoga', path: '/yoga' };
        } else if (lowerMsg.includes('relax') || lowerMsg.includes('music') || lowerMsg.includes('game') || lowerMsg.includes('breathe') || lowerMsg.includes('grounding') || lowerMsg.includes('calm')) {
            suggestedAction = { type: 'link', label: '🌊 Visit Relax Zone', path: '/relax' };
        } else if (lowerMsg.includes('assess') || lowerMsg.includes('test') || lowerMsg.includes('score') || lowerMsg.includes('progress') || lowerMsg.includes('checking')) {
            suggestedAction = { type: 'link', label: '📊 Take Assessment', path: '/assessment' };
        } else if (lowerMsg.includes('motivat') || lowerMsg.includes('stuck') || lowerMsg.includes('goal') || lowerMsg.includes('hobby') || lowerMsg.includes('hobbies')) {
            suggestedAction = { type: 'link', label: '💡 View Hobbies & Goals', path: '/hobbies' };
        } else if (lowerMsg.includes('food') || lowerMsg.includes('eat') || lowerMsg.includes('diet') || lowerMsg.includes('nutrition')) {
            suggestedAction = { type: 'link', label: '🍎 Food Explorer', path: '/food' };
        }

        try {
            // Priority 1: Gemini (Smart history awareness + Voice)
            const result = await geminiService.chatWithMemoryAndAudio(message, memories, chatHistory);
            botResponse = result.text;
            audioData = result.audio;
        } catch (geminiError) {
            console.warn("Gemini Error (falling back to OpenAI):", geminiError.message);
            try {
                // Priority 2: OpenAI Fallback
                const result = await openaiService.chatWithMemory(message, memories, chatHistory);
                botResponse = result.text;
                audioData = result.audio;
            } catch (openaiError) {
                console.error("All AI Services failed. Returning basic wellness response.");
                // Use Gemini's built-in fallback logic if API fails
                const isFirstMessage = !chatHistory || chatHistory.length === 0;
                botResponse = geminiService.getBuiltInResponse(message, isFirstMessage, memories);
            }
        }

        // ── 5. Save to Mem0 (async — don't block response) ──────────────────
        mem0Service.addMemory(userId, [
            { role: "user", content: message },
            { role: "assistant", content: botResponse }
        ]).catch(err => console.error("Mem0 Save Error:", err.message));

        // ── 6. Save to local MongoDB + Supabase Sync ────────────────────────
        let history = historyDoc || new ChatHistory({ user: req.user._id, messages: [] });
        history.messages.push({ sender: 'user', text: message });
        history.messages.push({ sender: 'bot', text: botResponse });
        // Keep last 100 messages
        if (history.messages.length > 100) {
            history.messages = history.messages.slice(history.messages.length - 100);
        }
        await history.save();

        // Dual Persistence: Sync latest history to Supabase
        supabaseService.syncHistory(userId, history.messages);

        return res.json({
            response: botResponse,
            context: null,
            audio: audioData || null,
            suggestedAction: suggestedAction
        });

    } catch (error) {
        console.error("Chat Controller Error:", error.message);
        // Never expose raw error to user
        return res.json({
            response: "I'm still here, but I'm having trouble reaching my AI brain. I can still help with basic wellness tips though! What's on your mind?",
            audio: null,
            context: null
        });
    }
};

// @desc    Get chat history
// @route   GET /api/chat
// @access  Private
const getChatHistory = async (req, res) => {
    try {
        let history = await ChatHistory.findOne({ user: req.user._id });

        if (!history) {
            const recovered = await supabaseService.recoverHistory(req.user._id.toString());
            if (recovered) {
                return res.json(recovered);
            }
        }

        res.json(history ? history.messages : []);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { chat, getChatHistory };
