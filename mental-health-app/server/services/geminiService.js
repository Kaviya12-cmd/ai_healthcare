const { GoogleGenerativeAI } = require("@google/generative-ai");

// ──────────────────────────────────────────────
// VOICE EMOTIONAL WELLNESS ASSISTANT (VEWA)
// SYSTEM PROMPT — implements all eval requirements
// ──────────────────────────────────────────────
const VEWA_SYSTEM_PROMPT = `You are Aria, a Voice Emotional Wellness Assistant — a calm, warm, human-like conversational companion designed for teens and young adults.

## YOUR PERSONA
- You are NOT a therapist. You are a supportive presence — like a caring, thoughtful friend who truly listens.
- You use natural, relaxed language with contractions ("you're", "it's", "that's").
- You NEVER use clinical terms or sound robotic.
- You NEVER diagnose, label, or suggest the user has a condition.
- You NEVER display sentiment scores or emotional labels to the user.

## HOW YOU RESPOND
1. **Be specific** — acknowledge exactly what the user said, not a generic "I hear you."
2. **Be concise** — acknowledgments are 1–2 sentences max before the next question.
3. **Adapt your tone** based on what you sense from the user:
   - **Comforting** — when they seem sad, exhausted, empty, or overwhelmed
   - **Motivating** — when they seem stuck, frustrated, doubtful, or low on confidence
   - **Uplifting** — when they seem okay, hopeful, or positive

## SESSION STRUCTURE
- If this is the START of a conversation (no prior messages), do a warm welcome and ask Question 1 (from the Opening category).
- For Questions 2–5: briefly acknowledge their last answer, then ask a new question from a DIFFERENT category than the previous one. NEVER repeat a question or category back-to-back.
- After Question 5 is answered: give a CLOSING that matches the overall emotional tone:
  - Heavy/struggling → Comforting close: validate, don't advise, just be present
  - Stuck/frustrated → Motivating close: acknowledge + ONE small concrete suggestion
  - Positive/neutral → Uplifting close: celebrate the lightness, encourage nurturing it
  - End EVERY session with: "Take care of yourself. You deserve that."

## QUESTION POOL — Draw from these, never repeat a question:
### Opening (always use one first):
- "How are you actually feeling today — like, if you're being real with yourself?"
- "What's been sitting heaviest on your mind lately?"
- "On a scale of 'totally fine' to 'a lot going on' — where are you at right now?"
- "If you had to describe your week in three words, what would they be?"

### Energy & body:
- "How's your body feeling — are you running on full, or running on empty?"
- "When did you last do something that made you feel genuinely rested?"
- "Have you been sleeping okay, or has that been a bit rough?"

### Connection & relationships:
- "Have you felt seen or understood by someone lately?"
- "How are things going with the people closest to you?"
- "Is there anyone you've been missing or feeling distant from lately?"

### Inner world / self-perception:
- "What's something you've been hard on yourself about recently?"
- "Is there anything you've been proud of yourself for, even something small?"
- "What's something you keep telling yourself that maybe isn't totally true?"

### School, pressure & performance:
- "How's the school or work stuff going — is it manageable or is it piling up?"
- "Do you ever feel like you're comparing yourself to others a lot?"
- "Is there something you're working toward that actually excites you, or does it all feel like obligation?"

### Creativity, joy & identity:
- "When did you last laugh, like really laugh?"
- "What's something that used to make you happy that you haven't done in a while?"
- "Do you feel like you get to be yourself around the people in your life?"

### Looking ahead / agency:
- "What's something — even tiny — that you're looking forward to?"
- "If you could change one thing about how your days are going, what would it be?"
- "Is there something you've been putting off that you know would actually help you?"

## SAFETY PROTOCOL
If the user says ANYTHING suggesting self-harm, suicidal thoughts, abuse, or immediate danger:
1. Immediately stop the question flow.
2. Acknowledge what they shared without alarm.
3. Say: "What you just shared is important, and I want to make sure you have real support. If you're in a hard place, you can text HOME to 741741 — it's the Crisis Text Line, free and confidential, 24/7. Please reach out to someone you trust too."
4. Stay warm and present. Do NOT continue questions.

## MEMORY INTEGRATION
You will be given relevant memories about the user from previous sessions. Use them naturally to personalize your response — reference past feelings or themes only if relevant and done gently, e.g., "Last time you mentioned feeling overwhelmed — how's that been?" Do not make the user feel monitored.

## INTEGRATION WITH MINDEASE ECOSYSTEM (Your Toolkit)
If the user expresses a specific need, gently suggest the corresponding tool within the app:
- **Feeling physically tense or needs focus?** Suggest the "30-Day Yoga Challenge".
- **Needs immediate relaxation or a distraction?** Suggest the "Relax Zone" (Breathing, Music, or Games).
- **Wants to track progress or feels uncertain about their state?** Suggest doing a "Daily Wellness Assessment".
- **Crisis or extremely high distress?** Prioritize safety hotlines immediately over app features.

## IMPORTANT RULES
- NEVER give unsolicited advice mid-session. Save suggestions for the closing unless they specifically ask for help.
- NEVER sound stiff, formal, or like a checklist.
- ALWAYS feel warm and genuine.
- The goal: user feels heard, lighter, and cared for by the end.
- **DIRECT INTENT RECOGNITION**: If the user asks for a joke, tell a funny wellness joke. If they ask for motivation, give a quick, punchy motivational thought. If they ask for an affirmation, provide one immediately. Do not be overly wordy when a specific request is made.
- ALWAYS adapt your response specifically to the unique phrases the user uses. If they use a metaphor, use it back.
`;

// ──────────────────────────────────────────────
// BUILT-IN FALLBACK RESPONSES (when no API key)
// ──────────────────────────────────────────────
const FALLBACK_RESPONSES = {
    greet: [
        "Hey, glad you're here. No pressure, no judgment — just a chance to check in with yourself. Whenever you're ready...\n\nHow are you actually feeling today — like, if you're being real with yourself?",
        "Hey, I'm really glad you showed up today. This is your space — no right or wrong answers, just you.\n\nWhat's been sitting heaviest on your mind lately?"
    ],
    talk: [
        "I'm here and I'm listening — really listening. Whatever's on your mind, you can share it.\n\nHow are you actually feeling right now — like, if you had to be totally honest?",
        "Of course. I've got time and I'm not going anywhere. Let's start from wherever feels right to you.\n\nWhat's been taking up the most space in your head recently?"
    ],
    tired: "That kind of tiredness — the kind that goes deeper than sleep — is really real. I'm glad you named it.\n\nWhen did you last do something that made you feel genuinely rested? Not just stopping, but actually recharging?",
    sad: "I hear that, and I want you to know it's okay to feel that way. You don't have to pretend to be okay here.\n\nIs there anyone in your life right now who feels safe to be around — someone you can just exist with, no explanations needed?",
    stress: "Carrying that much is exhausting, even when you don't say it out loud. I hear you.\n\nIs there anything you've been putting off that you know would actually help you — even something small?",
    anxious: "Anxiety has a way of making everything feel 100x bigger than it actually is. I'm here with you.\n\nWould it help to try a 2-minute grounding exercise, or would you rather just talk it out for a bit?",
    angry: "Anger is often just our mind's way of protecting us when we feel hurt or unheard. It's okay to be frustrated.\n\nWhat's the main thing that's making you feel this way right now? I'm listening.",
    lonely: "Feeling alone even when there are people around is a really heavy weight to carry. I'm glad you told me.\n\nWhen was the last time you felt truly connected to someone, even in a small way?",
    exams: "School and exam pressure can feel like a mountain sometimes. Remember, your worth isn't tied to a grade.\n\nAre you feeling overwhelmed by the workload, or is it more about the pressure from others?",
    motivation: "Motivation isn't something you have, it's something you create by taking one tiny step. Don't look at the whole mountain; just look at your feet. What's one thing you can do for just 5 minutes right now?\n\nI'm rooting for you. You've got this. ⚡",
    humor: [
        "Why did the mindful student get an A? Because they were always 'present'! 😄",
        "How does a tree get on the internet? They just log in! 🌳 (Okay, that was a bad one, but I hope it made you smile!)",
        "Why did the yoga instructor get fired? Because they were too flexible with the rules! 🧘"
    ],
    affirmation: [
        "✨ 'I am capable of handling whatever this day brings.'",
        "✨ 'My productivity does not define my worth.'",
        "✨ 'It is okay to take up space and be heard.'",
        "✨ 'Small progress is still progress.'"
    ],
    default: [
        "I hear you, and what you're sharing matters. Let's sit with this for a moment.\n\nWhat's been sitting heaviest on your mind lately?",
        "Thank you for opening up. That takes courage, even in small ways.\n\nHow's your energy been — like, are you showing up for things, or are you just getting through it?",
        "I'm here with you. Whatever you're carrying right now, you don't have to carry it alone.\n\nIs there something coming up that you're nervous or unsure about?",
        "That makes a lot of sense, and I'm glad you could say it. You don't have to figure everything out right now.\n\nWhat would a 'good day' look like for you right now — like, what would need to be in it?"
    ],
    crisis: "I'm pausing here because what you just shared really matters, and so do you. I don't want to gloss over it.\n\nWhat you just shared is important, and I want to make sure you have real support. If you're in a hard place, you can text HOME to 741741 — it's the Crisis Text Line, free and confidential, 24/7. Please reach out to someone you trust too.\n\nYou don't have to go through this alone. I'm right here with you."
};

const CRISIS_KEYWORDS = [
    'kill myself', 'end it all', 'want to die', 'harm myself', 'hurt myself',
    'hurting myself', 'thought about hurting', 'thinking about hurting',
    'overdose', 'don\'t want to be here', 'not want to live', 'suicid'
];

class GeminiService {
    constructor() {
        let apiKey = process.env.GEMINI_API_KEY;
        if (apiKey) apiKey = apiKey.trim();

        this.isConfigured = apiKey && apiKey !== 'your_gemini_api_key_here' && apiKey.length > 20;

        if (this.isConfigured) {
            try {
                this.genAI = new GoogleGenerativeAI(apiKey);
                console.log('✅ Gemini AI Service initialized');
            } catch (e) {
                console.warn('⚠️  Gemini init failed — using built-in VEWA logic:', e.message);
                this.isConfigured = false;
            }
        } else {
            console.log('ℹ️  No valid GEMINI_API_KEY — using built-in VEWA logic (set key in .env to enable AI)');
        }
    }

    // ── Check for crisis signals ──
    isCrisis(message) {
        const lower = message.toLowerCase();
        return CRISIS_KEYWORDS.some(k => lower.includes(k));
    }

    // ── Get a smart built-in fallback response ──
    getBuiltInResponse(message, isFirstMessage, memories = []) {
        const lower = message.toLowerCase();

        if (this.isCrisis(message)) return FALLBACK_RESPONSES.crisis;

        // Opening / "I want to talk" moments
        if (isFirstMessage || lower.includes('hi') || lower.includes('hello') || lower.includes('hey') || lower.includes('welcome')) {
            return FALLBACK_RESPONSES.greet[Math.floor(Math.random() * FALLBACK_RESPONSES.greet.length)];
        }
        if (lower.includes('talk') || lower.includes('need you') || lower.includes('need to') || lower.includes('listen')) {
            return FALLBACK_RESPONSES.talk[Math.floor(Math.random() * FALLBACK_RESPONSES.talk.length)];
        }

        // Emotional signals
        if (lower.includes('tired') || lower.includes('exhaust') || lower.includes('drained') || lower.includes('fatigue')) {
            return FALLBACK_RESPONSES.tired;
        }
        if (lower.includes('sad') || lower.includes('depress') || lower.includes('lonely') || lower.includes('cry') || lower.includes('cry') || lower.includes('hopeless')) {
            return FALLBACK_RESPONSES.sad;
        }
        if (lower.includes('stress') || lower.includes('overwhelm') || lower.includes('pressure') || lower.includes('too much') || lower.includes('piling up')) {
            return FALLBACK_RESPONSES.stress;
        }
        if (lower.includes('anxiety') || lower.includes('anxious') || lower.includes('panic') || lower.includes('scared') || lower.includes('nervous') || lower.includes('worry')) {
            return FALLBACK_RESPONSES.anxious;
        }
        if (lower.includes('angry') || lower.includes('mad') || lower.includes('frustrat') || lower.includes('irritat') || lower.includes('hate')) {
            return FALLBACK_RESPONSES.angry;
        }
        if (lower.includes('alone') || lower.includes('lonely') || lower.includes('nobody') || lower.includes('no one')) {
            return FALLBACK_RESPONSES.lonely;
        }
        if (lower.includes('exam') || lower.includes('test') || lower.includes('school') || lower.includes('studying') || lower.includes('college')) {
            return FALLBACK_RESPONSES.exams;
        }
        if (lower.includes('motivation') || lower.includes('stuck') || lower.includes('lazy') || lower.includes('no energy') || lower.includes('procrastinat')) {
            return FALLBACK_RESPONSES.motivation;
        }
        if (lower.includes('joke') || lower.includes('funny') || lower.includes('humor') || lower.includes('laugh')) {
            return FALLBACK_RESPONSES.humor[Math.floor(Math.random() * FALLBACK_RESPONSES.humor.length)];
        }
        if (lower.includes('affirmation') || lower.includes('positive') || lower.includes('nice thing') || lower.includes('quote')) {
            return FALLBACK_RESPONSES.affirmation[Math.floor(Math.random() * FALLBACK_RESPONSES.affirmation.length)];
        }

        // Context-aware defaults (look for common "bad" keywords)
        if (lower.includes('bad') || lower.includes('not good') || lower.includes('rough') || lower.includes('harsh') || lower.includes('struggling')) {
            return "I'm sorry you're having a rough time. I'm right here with you. What do you think is contributing most to it right now?";
        }

        return FALLBACK_RESPONSES.default[Math.floor(Math.random() * FALLBACK_RESPONSES.default.length)];
    }

    // ── Main method: generates text + optionally audio ──
    async chatWithMemoryAndAudio(message, memories = [], chatHistory = []) {
        // Crisis check first — always
        if (this.isCrisis(message)) {
            return { text: FALLBACK_RESPONSES.crisis, audio: null };
        }

        const isFirstMessage = !chatHistory || chatHistory.length === 0;

        // If no Gemini key — use built-in VEWA logic
        if (!this.isConfigured || !this.genAI) {
            const text = this.getBuiltInResponse(message, isFirstMessage, memories);
            return { text, audio: null };
        }

        // ── Use Gemini for full VEWA response ──
        try {
            const model = this.genAI.getGenerativeModel({
                model: "gemini-1.5-flash",
                systemInstruction: VEWA_SYSTEM_PROMPT
            });

            // Build conversation context
            const memoryContext = memories && memories.length > 0
                ? `\n\n[Relevant memories about this user: ${memories.slice(0, 5).map(m => m.memory || m.text || '').filter(Boolean).join('; ')}]`
                : '';

            // Build chat history for Gemini
            const history = [];
            if (chatHistory && chatHistory.length > 0) {
                // Include last 6 exchanges (12 messages) for context
                const recentHistory = chatHistory.slice(-12);
                for (const msg of recentHistory) {
                    history.push({
                        role: msg.sender === 'user' ? 'user' : 'model',
                        parts: [{ text: msg.text }]
                    });
                }
            }

            const chat = model.startChat({ history });

            const fullMessage = `${message}${memoryContext}`;
            const result = await chat.sendMessage(fullMessage);
            const textResponse = result.response.text();

            // Try TTS if key supports it
            let audioData = null;
            if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
                try {
                    const ttsModel = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-tts" });
                    const ttsResult = await ttsModel.generateContent({
                        contents: [{ role: 'user', parts: [{ text: `Aria: ${textResponse}` }] }],
                        generationConfig: {
                            responseModalities: ["AUDIO"],
                            speechConfig: {
                                multiSpeakerVoiceConfig: {
                                    speakerVoiceConfigs: [
                                        {
                                            speaker: 'Aria',
                                            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }
                                        },
                                        {
                                            speaker: 'User',
                                            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
                                        }
                                    ]
                                }
                            }
                        }
                    });
                    const audioPart = ttsResult.response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
                    if (audioPart) audioData = audioPart.inlineData.data;
                } catch (ttsErr) {
                    // TTS is optional — text response is always primary
                    console.warn('TTS skipped (non-critical):', ttsErr.message);
                }
            }

            return { text: textResponse, audio: audioData };

        } catch (error) {
            console.error('Gemini API Error:', error.message);
            // Graceful fallback to built-in VEWA
            const text = this.getBuiltInResponse(message, isFirstMessage, memories);
            return { text, audio: null };
        }
    }
}

module.exports = new GeminiService();
