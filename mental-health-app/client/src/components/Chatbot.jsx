import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { FaRobot, FaPaperPlane, FaTimes, FaCircle, FaVolumeUp, FaVolumeMute, FaHeart, FaBrain, FaChartBar, FaMicrophone } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* ──────────────────────────────────────────────────────────────────────
   KNOWLEDGE BANKS
────────────────────────────────────────────────────────────────────── */
const HUMOR = [
    "Here's a brain fact: worrying burns zero calories. So at least you're not gaining weight! 😄",
    "Remember: even your phone needs to recharge — you're allowed to rest too! 🔋",
    "Did you know? Smiling uses fewer muscles than frowning. Choose the lazy option! 😁",
    "Plot twist: you've survived 100% of your hard days so far. Impressive stats! 📊",
    "Hydration check! 💧 Your brain is 75% water. Drink up and outsmart your worries!",
];

const COPING_TIPS = {
    STRESS: [
        "🌬️ Try box breathing: Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Repeat 4 times.",
        "🧘 Progressive muscle relaxation: tense each muscle group for 5s, then release.",
        "📝 Brain dump: write every worry on paper to externalize and defuse them.",
        "🎵 Listen to 432 Hz music — it's scientifically linked to stress reduction.",
        "🚶 A 10-minute walk can reduce cortisol by up to 20%. Step outside if you can!",
    ],
    ANXIETY: [
        "🌿 5-4-3-2-1 grounding: Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
        "🫁 Breathe out LONGER than you breathe in — this activates your rest system.",
        "🎯 Anchor thought: 'This feeling is temporary. I have handled this before.'",
        "🧊 Hold an ice cube for 30 seconds. Cold temperature interrupts anxiety spirals.",
        "💬 Say your name aloud in third person — it creates soothing mental distance.",
    ],
    SADNESS: [
        "🫂 Reach out to one person you trust — connection is medicine.",
        "✨ Write 3 tiny things you're grateful for today, even small ones.",
        "🌅 Step into sunlight for 10 minutes — it boosts serotonin naturally.",
        "🎨 Express yourself creatively — draw, paint, or journal without judgment.",
        "🛀 A warm bath/shower physically mimics the feeling of being held. Try it!",
    ],
    ANGER: [
        "🥊 Physical release: 10 jumping jacks or punch a pillow safely.",
        "🌊 Visualize your anger as a wave — watch it rise, peak, and fall.",
        "⏱️ Delay rule: wait 10 minutes before responding to anything that angered you.",
        "📖 Write an angry letter you'll never send — let it all out, then delete it.",
        "🧊 Splash cold water on your face — triggers the dive reflex, calming your heart.",
    ],
    SLEEP: [
        "🌙 Military sleep method: relax face, drop shoulders, breathe out. Works in 2 min!",
        "📵 No screens 30 min before bed — blue light suppresses melatonin.",
        "🌡️ Keep your room slightly cool (65-68°F) for optimal sleep.",
        "🍵 Herbal teas: chamomile, ashwagandha, or lavender before bed.",
        "📓 Schedule your worries — write tomorrow's to-do list tonight to clear your mind.",
    ],
    MOTIVATION: [
        "🏆 Break your goal into the smallest possible step. Do JUST that one thing.",
        "⚡ Use the 2-minute rule: if it takes less than 2 minutes, do it NOW.",
        "🎯 Visualize your future-self proud of you RIGHT NOW finishing this task.",
        "🎵 Create a 'let's do this' playlist and play it only when working.",
        "📊 Track tiny wins — completing any small task releases dopamine!",
    ],
    YOGA: [
        "🧘 Yoga helps connect your breath to your body. Try a simple Child's Pose to ground yourself.",
        "☀️ A few Sun Salutations can dramatically shift your energy levels.",
        "🫁 Focus on your breath — inhale for 4, exhale for 4. This is the heart of yoga.",
    ],
    FOOD: [
        "🍎 Brain food: blueberries and walnuts are amazing for focus and mood.",
        "💧 Check your hydration! Being even slightly dehydrated can make you feel anxious.",
        "🍵 Try green tea — it contains L-theanine which promotes relaxation without drowsiness.",
    ],
};

const AFFIRMATIONS = [
    "You are stronger than the challenges you face today. 🌟",
    "Every breath you take is a new opportunity to begin again. 🌸",
    "You deserve kindness, especially from yourself. 💜",
    "Growth is not linear — your setbacks are setup for a comeback. ✨",
    "You are worthy of peace, rest and joy. 🌿",
    "It's okay to not be okay. Healing takes time and that's beautiful. 🌊",
];

const ASSESSMENT_RESPONSES = {
    HIGH_STRESS: [
        "I can see from your recent check-in that stress has been weighing heavily on you. That takes real strength to acknowledge. 💙",
        "Your assessment shows elevated stress levels. I want you to know — this is valid and manageable. Would you like a 2-minute breathing exercise right now?",
    ],
    HIGH_ANXIETY: [
        "Your recent assessment indicates anxiety. I'm here with you. Anxiety often feels bigger than it is — let's gently work through it together.",
        "I noticed your anxiety scores have been high. Would you like a quick grounding exercise to anchor yourself in the present moment?",
    ],
    HIGH_DEPRESSION: [
        "I see your mood scores have been low recently. I just want to say: you're not alone in this, and reaching out (even to me!) is a brave step. 🫂",
        "Depression can make everything feel heavier. One tiny step forward today is enough. What's ONE small kind thing you could do for yourself right now?",
    ],
    POOR_SLEEP: [
        "Your sleep scores suggest you haven't been resting well. Sleep deprivation affects everything — mood, focus, resilience. Let's try to improve this together.",
        "I noticed from your assessment that sleep is a challenge. Want me to share a military-tested sleep technique that works in under 2 minutes?",
    ],
    LOW_MOTIVATION: [
        "It looks like your motivation has been low lately. That's completely valid — sometimes our inner battery just needs a recharge. No pressure!",
        "Your assessment shows low motivation. Remember: momentum creates motivation, not the other way around. What's one tiny thing you could start with?",
    ],
    GOOD: [
        "Your recent assessment scores look good! 🌟 It's wonderful to see you're in a positive space. Keep nurturing that energy!",
        "According to your check-in, you're doing relatively well! How can I help you maintain and grow this momentum?",
    ],
};

const analyzeAssessmentSeverity = (assessment) => {
    if (!assessment) return null;
    const { breakdown, totalScore } = assessment;
    const results = {};

    if (breakdown) {
        results.stress = breakdown.Stress > 4 ? 'HIGH' : breakdown.Stress > 2 ? 'MODERATE' : 'LOW';
        results.anxiety = breakdown.Anxiety > 4 ? 'HIGH' : breakdown.Anxiety > 2 ? 'MODERATE' : 'LOW';
        results.depression = breakdown.Depression > 4 ? 'HIGH' : breakdown.Depression > 2 ? 'MODERATE' : 'LOW';
        results.sleep = breakdown.Sleep > 4 ? 'HIGH' : breakdown.Sleep > 2 ? 'MODERATE' : 'LOW';
        results.motivation = breakdown.Motivation > 4 ? 'HIGH' : breakdown.Motivation > 2 ? 'MODERATE' : 'LOW';
    }

    results.overall = totalScore > 20 ? 'HIGH' : totalScore > 10 ? 'MODERATE' : 'LOW';
    return results;
};

const getAssessmentContextMessage = (severity) => {
    if (!severity) return null;
    if (severity.stress === 'HIGH') return ASSESSMENT_RESPONSES.HIGH_STRESS[Math.floor(Math.random() * 2)];
    if (severity.anxiety === 'HIGH') return ASSESSMENT_RESPONSES.HIGH_ANXIETY[Math.floor(Math.random() * 2)];
    if (severity.depression === 'HIGH') return ASSESSMENT_RESPONSES.HIGH_DEPRESSION[Math.floor(Math.random() * 2)];
    if (severity.sleep === 'HIGH') return ASSESSMENT_RESPONSES.POOR_SLEEP[Math.floor(Math.random() * 2)];
    if (severity.motivation === 'HIGH') return ASSESSMENT_RESPONSES.LOW_MOTIVATION[Math.floor(Math.random() * 2)];
    if (severity.overall === 'LOW') return ASSESSMENT_RESPONSES.GOOD[Math.floor(Math.random() * 2)];
    return null;
};

/* ──────────────────────────────────────────────────────────────────────
   EMOTION ENGINE
────────────────────────────────────────────────────────────────────── */
const analyzeEmotion = (text) => {
    const lower = text.toLowerCase();
    if (/suicide|die|kill myself|harm|end it|worthless|no point/.test(lower)) return 'CRISIS';
    if (/stress|overwhelm|pressure|too much|can't cope|exhausted|burned out/.test(lower)) return 'STRESS';
    if (/anxi|pani|scared|worried|nervous|dread|fear/.test(lower)) return 'ANXIETY';
    if (/sad|cry|depres|hopeless|lonely|alone|empty|numb|hurt/.test(lower)) return 'SADNESS';
    if (/angry|mad|furious|irritated|rage|frustrated/.test(lower)) return 'ANGER';
    if (/sleep|insomnia|tired|awake|can't sleep|fatigue/.test(lower)) return 'SLEEP';
    if (/motivat|lazy|unmotivated|stuck|procrastinat|no energy|can't start|goal/.test(lower)) return 'MOTIVATION';
    if (/yoga|asana|stretch|pose|breath work|exercise/.test(lower)) return 'YOGA';
    if (/food|hungry|eat|diet|nutrition|breakfast|lunch|dinner/.test(lower)) return 'FOOD';
    if (/bored|nothing to do|dull|restless/.test(lower)) return 'BOREDOM';
    if (/happy|good|great|awesome|wonderful|excited|joy/.test(lower)) return 'HAPPY';
    if (/joke|funny|laugh|humor/.test(lower)) return 'HUMOR_REQUEST';
    if (/affirmation|quote|wisdom|inspire/.test(lower)) return 'AFFIRMATION';
    if (/tip|advice|how to|help me|what should|coping/.test(lower)) return 'ADVICE';
    return 'NEUTRAL';
};

const PROACTIVE_CHECK_INS = [
    "Hey, I noticed you've been chatting for a while. How are you feeling right now, on a scale of 1-10? 💙",
    "Quick wellness check: Have you had water in the last hour? Staying hydrated helps your mood! 💧",
    "You seem engaged today! Want to take a 60-second breathing break together? 🌬️",
];

/* ──────────────────────────────────────────────────────────────────────
   CHATBOT COMPONENT
────────────────────────────────────────────────────────────────────── */
const Chatbot = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const displayName = user?.name || 'Friend';

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const [isTyping, setIsTyping] = useState(false);
    const [assessment, setAssessment] = useState(null);
    const [assessmentGreetGiven, setAssessmentGreetGiven] = useState(false);
    const [sessionEmotionLog, setSessionEmotionLog] = useState([]);
    const msgCountRef = useRef(0);

    const [flowState, setFlowState] = useState({
        active: false, type: null, step: 0, waitingForConsent: false
    });

    const [context, setContext] = useState(null);
    const [voiceEnabled, setVoiceEnabled] = useState(true);
    const [isListening, setIsListening] = useState(false);
    const [speaking, setSpeaking] = useState(null);
    const [suggestions, setSuggestions] = useState(['I feel stressed', 'I feel anxious', 'I need motivation', 'Tell me a joke']);

    const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    // Fetch chat history and assessment data when chatbot opens
    useEffect(() => {
        if (isOpen) {
            fetchAssessmentData();
            fetchChatHistory();
        }
    }, [isOpen]);

    const fetchChatHistory = async () => {
        try {
            setIsTyping(true);
            const res = await axios.get('/api/chat');
            if (res.data && res.data.length > 0) {
                const formattedHistory = res.data.map(m => ({
                    sender: m.sender === 'user' ? 'user' : 'bot',
                    text: m.text
                }));
                setMessages(formattedHistory);
            } else {
                welcomeUser();
            }
            setIsTyping(false);
        } catch (err) {
            console.error("Failed to fetch chat history:", err);
            welcomeUser();
            setIsTyping(false);
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Proactive check-ins disabled to ensure single response per input
    /*
    useEffect(() => {
        msgCountRef.current = messages.filter(m => m.sender === 'user').length;
        if (msgCountRef.current > 0 && msgCountRef.current % 10 === 0) {
            setTimeout(() => {
                const proactive = PROACTIVE_CHECK_INS[Math.floor(Math.random() * PROACTIVE_CHECK_INS.length)];
                addBotMessage(proactive);
            }, 3000);
        }
    }, [messages]);
    */

    const fetchAssessmentData = async () => {
        try {
            // Try to get assessment scores from the API
            const res = await axios.get('/api/assessment/status');
            if (res.data.completed) {
                // Get full assessment history for breakdown
                const historyData = JSON.parse(localStorage.getItem('mindease_assessment_history') || '[]');
                if (historyData.length > 0) {
                    const latest = historyData[historyData.length - 1];
                    setAssessment(latest);
                }
            }
        } catch (err) {
            // Silently use local storage fallback
            const historyData = JSON.parse(localStorage.getItem('mindease_assessment_history') || '[]');
            if (historyData.length > 0) {
                setAssessment(historyData[historyData.length - 1]);
            }
        }
    };

    const addBotMessage = (text, extra = {}, audio = null) => {
        setMessages(prev => [...prev, { sender: 'bot', text: text || '', ...extra }]);
        if (voiceEnabled) {
            if (audio) {
                playAudio(audio, Date.now());
            } else {
                speak(text || '', Date.now());
            }
        }
    };

    const playAudio = (base64Data, idx) => {
        if (!voiceEnabled) return;
        setSpeaking(idx);
        const audio = new Audio(`data:audio/wav;base64,${base64Data}`);
        audio.onended = () => setSpeaking(null);
        audio.onerror = () => setSpeaking(null);
        audio.play().catch(err => {
            console.error("Audio playback failed:", err);
            setSpeaking(null);
        });
    };

    const welcomeUser = () => {
        const hours = new Date().getHours();
        let timeGreet = hours < 12 ? '🌅 Good morning' : hours < 17 ? '☀️ Good afternoon' : '🌙 Good evening';
        const welcomeMsg = `${timeGreet}, ${displayName}! I'm Aria, your wellness companion. 🌿\n\nI'm here to listen, support, and help you feel better. How are you feeling right now?`;
        setMessages([{ sender: 'bot', text: welcomeMsg }]);
        setTimeout(() => { if (voiceEnabled) speak(welcomeMsg, 0); }, 500);
    };

    const speak = (text, idx) => {
        if (!voiceEnabled) return;
        if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text.replace(/[🌿🌸💙🫂✨🌟🌊🌅☀️🌙💜🫁🌬️🧘📝🎵🚶🌡️📵🍵📓🏆⚡🎯📊⏱️📖🧊🥊🌊💧🔋😄😁📊🎨🛀🎯🎵🌗🌙💤🌟🌸]]|[^\x00-\x7F]/g, ''));
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Zira') || v.name.includes('Female') || v.name.includes('Google US English'));
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.pitch = 1.1;
        utterance.rate = 0.9;
        utterance.volume = 1.0;
        utterance.onend = () => setSpeaking(null);
        utterance.onerror = () => setSpeaking(null);
        setSpeaking(idx);
        window.speechSynthesis.speak(utterance);
    };

    const stopSpeak = () => { window.speechSynthesis.cancel(); setSpeaking(null); };

    const toggleListening = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Speech recognition not supported in this browser.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        if (isListening) {
            recognition.stop();
            setIsListening(false);
            return;
        }

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            handleSend(null, transcript);
        };

        recognition.start();
    };

    /* ── MAIN SEND HANDLER ── */
    const handleSend = async (e, customMsg = null) => {
        if (e) e.preventDefault();
        const userMsg = customMsg || input;
        if (!userMsg.trim()) return;

        setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);

        // Track emotions in session
        const emotion = analyzeEmotion(userMsg);
        setSessionEmotionLog(prev => [...prev, emotion]);

        // Handle active flows first
        if (flowState.active) { handleFlowResponse(userMsg); return; }

        // Crisis check (Handled as priority)
        if (emotion === 'CRISIS') {
            setTimeout(() => {
                const crisisMsg = `${displayName}, I'm hearing a lot of pain in your words. You are NOT alone. 💙\n\nPlease reach out RIGHT NOW:\n• iCall: 9152987821\n• Vandrevala Foundation: 1860-2662-345 (24/7)\n• NIMHANS: 080-46110007\n\nType "safe" when you're with someone, or keep talking to me. I'm here.`;
                addBotMessage(crisisMsg);
                setIsTyping(false);
            }, 800);
            return;
        }

        // Single Source of Truth: Send to backend (VEWA session handled by AI)
        try {
            // Send the last 12 messages as context for Gemini to maintain the session thread
            const recentHistory = messages.slice(-12).map(m => ({ sender: m.sender, text: m.text }));
            const res = await axios.post('/api/chat', { message: userMsg, context, chatHistory: recentHistory });
            const botReply = res.data.response;
            const newContext = res.data.context;

            setTimeout(() => {
                addBotMessage(botReply, { suggestedAction: res.data.suggestedAction }, res.data.audio);
                setContext(newContext);
                setIsTyping(false);
                updateSuggestions(userMsg);
            }, 800);
        } catch (err) {
            console.warn("Backend unavailable, using local wellness engine.", err.message);
            setIsTyping(false);

            if (err.response && err.response.status === 401) {
                addBotMessage("It looks like your session might have expired. Please try refreshing the page or logging in again to continue our full conversation. 🔒");
                return;
            }

            // LOCAL FALLBACK ENGINE
            const localEmotion = analyzeEmotion(userMsg);
            let responseText = "";
            let suggestedAction = null;

            if (localEmotion === 'MOTIVATION') {
                const tips = COPING_TIPS.MOTIVATION;
                responseText = `I hear you're looking for some motivation. Sometimes the smallest step is the hardest. Motivation isn't something you have, it's something you create by taking one tiny step. ✨\n\nHow about checking out our Hobbies section to find something that excites you?`;
                suggestedAction = { type: 'link', label: '💡 View Hobbies & Goals', path: '/hobbies' };
            } else if (localEmotion === 'ANXIETY') {
                const tips = COPING_TIPS.ANXIETY;
                responseText = `I'm sorry you're feeling anxious right now. Let's try to ground ourselves. Anxiety often feels bigger than it is — let's gently work through it together. 🌬️\n\nWould you like to try a guided breathing exercise right now?`;
                setFlowState({ active: true, type: 'breathing', step: 0, waitingForConsent: true });
            } else if (localEmotion === 'STRESS') {
                const tips = COPING_TIPS.STRESS;
                responseText = `Stress can be really overwhelming. Remember to be kind to yourself. 💙\n\n${tips[Math.floor(Math.random() * tips.length)]}\n\nOur Relax Zone has some great music and games to help you unwind.`;
                suggestedAction = { type: 'link', label: '🌊 Visit Relax Zone', path: '/relax' };
            } else if (localEmotion === 'YOGA') {
                responseText = `Yoga is a fantastic way to release physical and mental tension. 🧘\n\nI can guide you to our Yoga Module where we have sessions for every level. Want to start a 5-minute stretch?`;
                suggestedAction = { type: 'link', label: '🧘 Start Daily Yoga', path: '/yoga' };
            } else if (localEmotion === 'FOOD') {
                responseText = `Fueling your body with the right things can really help your mind. 🍎\n\nI've got a Food Explorer module that suggests meals based on how you feel. Want to take a look?`;
                suggestedAction = { type: 'link', label: '🍎 Food Explorer', path: '/food' };
            } else if (localEmotion === 'SADNESS') {
                responseText = `It's okay to feel sad. I'm here to listen. 🫂\n\nYou don't have to carry this alone. Sometimes talking it out or a small check-in can help.`;
                suggestedAction = { type: 'link', label: '📊 Take Assessment', path: '/assessment' };
            } else if (localEmotion === 'HUMOR_REQUEST') {
                responseText = HUMOR[Math.floor(Math.random() * HUMOR.length)];
            } else if (localEmotion === 'AFFIRMATION') {
                responseText = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
            } else {
                responseText = "I'm still here — my AI connection is a bit unstable right now, but I'm listening. That sounds important. Tell me more about how you're feeling?";
            }

            addBotMessage(responseText, { suggestedAction });
            updateSuggestions(userMsg);
        }
    };

    const updateSuggestions = (msg) => {
        const lower = msg.toLowerCase();
        if (lower.includes('music') || lower.includes('tune') || lower.includes('playlist')) {
            setSuggestions(['Nature Sounds 🌲', 'Lofi Focus 🎧', 'Happy Vibes ☀️', 'Show more']);
        } else if (lower.includes('sleep') || lower.includes('tired') || lower.includes('rest')) {
            setSuggestions(['Sleep tips 🌙', 'Meditation guide 🧘', 'Relaxing Music 🎵', 'Why am I tired?']);
        } else if (lower.includes('stress') || lower.includes('anxious') || lower.includes('worry')) {
            setSuggestions(['Box Breathing 🌬️', 'Grounding 5-4-3-2-1 🖐️', 'Affirmation ✨', 'Talk it out']);
        } else if (lower.includes('yoga') || lower.includes('stretch') || lower.includes('asana')) {
            setSuggestions(['Beginner Yoga 🧘', 'Day 1 Pose', 'Benefits of Yoga', 'Start Challenge']);
        } else if (lower.includes('joke') || lower.includes('funny') || lower.includes('laugh')) {
            setSuggestions(['Another joke! 😄', 'Tell me a fact', 'Make me smile', 'I feel better']);
        } else if (lower.includes('motivation') || lower.includes('stuck') || lower.includes('goal')) {
            setSuggestions(['Daily Quote 💡', 'One tiny step', 'Celebrate progress', 'I need a boost']);
        } else {
            setSuggestions(['I feel stressed', 'Tell me a joke', 'Give me an affirmation', 'I need motivation']);
        }
    };

    const handleFlowResponse = (userMsg) => {
        const lower = userMsg.toLowerCase();

        if (flowState.waitingForConsent) {
            if (/yes|sure|okay|please|yeah|try|guide|okay|let's|go/.test(lower)) {
                if (flowState.type === 'breathing') startBreathingExercise();
                else if (flowState.type === 'grounding') startGroundingExercise();
                else if (flowState.type === 'music_offer') offerMusicOrAffirmation();
                else if (flowState.type === 'sleep_meditation') startSleepMeditation();
            } else {
                setFlowState({ active: false, type: null, step: 0, waitingForConsent: false });
                setTimeout(() => {
                    addBotMessage(`That's perfectly okay. We can do whatever feels right for you. 😊 What's on your mind?`);
                    setIsTyping(false);
                }, 600);
            }
            return;
        }
        setFlowState({ active: false, waitingForConsent: false });
        handleSend(null, userMsg);
    };

    const startBreathingExercise = () => {
        setFlowState({ ...flowState, waitingForConsent: false });
        const sequence = [
            { text: "Perfect! Let's begin. 🧘 Find a comfortable position. Close your eyes if you like.", delay: 1000 },
            { text: "🌬️ Inhale slowly through your nose... 1... 2... 3... 4...", delay: 5000 },
            { text: "💨 Hold gently... 1... 2... 3... 4... (You're doing great!)", delay: 5000 },
            { text: "🌊 Exhale slowly through your mouth... let all tension go... 1... 2... 3... 4...", delay: 6000 },
            { text: "✨ Hold empty... 1... 2... 3... 4...", delay: 5000 },
            { text: "🌬️ Once more — deep inhale... filling your lungs with calm...", delay: 5000 },
            { text: "🌊 And release... beautifully done. You are safe. You are calm. ☁️", delay: 5000 },
            { text: `💙 How do you feel now, ${displayName}? That was 1 full box breathing cycle — a technique used by Navy SEALs to calm under pressure! 😊`, delay: 3000 }
        ];
        let totalDelay = 0;
        sequence.forEach((step, index) => {
            totalDelay += step.delay;
            setTimeout(() => {
                if (index === 0) setIsTyping(false);
                addBotMessage(step.text);
                if (index === sequence.length - 1) {
                    setFlowState({ active: false, waitingForConsent: false });
                    setSuggestions(['I feel better!', 'Do it again', 'Give me a tip', 'Back to chat']);
                }
            }, totalDelay);
        });
    };

    const startGroundingExercise = () => {
        setFlowState({ ...flowState, waitingForConsent: false });
        const sequence = [
            { text: "Let's do the 5-4-3-2-1 grounding exercise. Take a slow breath first. 🌬️", delay: 2000 },
            { text: "👁️ Look around and name 5 things you can SEE right now. (Tell me what you see!)", delay: 4000 },
            { text: "✋ Now notice 4 things you can TOUCH or feel (clothing, chair, floor).", delay: 5000 },
            { text: "👂 Listen carefully — what 3 sounds can you HEAR right now?", delay: 5000 },
            { text: "👃 Take a deep breath — what 2 things can you SMELL?", delay: 5000 },
            { text: "👅 Finally, what 1 thing can you TASTE (even just the air or a drink)?", delay: 5000 },
            { text: "🌿 Come back to this moment. You are HERE. You are SAFE. The anxiety cannot hurt you. 💙", delay: 4000 },
        ];
        let totalDelay = 0;
        sequence.forEach((step, index) => {
            totalDelay += step.delay;
            setTimeout(() => {
                if (index === 0) setIsTyping(false);
                addBotMessage(step.text);
                if (index === sequence.length - 1) {
                    setFlowState({ active: false, waitingForConsent: false });
                    setSuggestions(['I feel grounded', 'Another exercise', 'Talk to me']);
                }
            }, totalDelay);
        });
    };

    const offerMusicOrAffirmation = () => {
        setFlowState({ ...flowState, waitingForConsent: false });
        setTimeout(() => {
            const affirmation = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
            addBotMessage(`✨ "${affirmation}"\n\nFor music, try searching "432 Hz healing music" or "Lo-fi for anxiety" on YouTube. 🎵\nStudies show music at these frequencies reduces cortisol significantly!`);
            setIsTyping(false);
            setSuggestions(['Another affirmation', 'Breathing exercise?', 'I feel better']);
        }, 1000);
    };

    const startSleepMeditation = () => {
        setFlowState({ ...flowState, waitingForConsent: false });
        const sequence = [
            { text: "🌙 Let's prepare your body and mind for rest. Lie down or sit comfortably.", delay: 2000 },
            { text: "🌬️ Take 3 deep breaths. In through your nose... out through your mouth. Let your body feel heavy.", delay: 6000 },
            { text: "🦶 Feel your feet relax. Let go of any tension there. Imagine warm light flowing through them.", delay: 7000 },
            { text: "🦵 Move up to your legs and hips. Allow them to sink into your bed/chair. Completely relaxed.", delay: 7000 },
            { text: "🫀 Your torso softens. Your breathing slows naturally. Your heartbeat steadies.", delay: 7000 },
            { text: "🙌 Your shoulders drop. Your arms go heavy. Your neck and face relax — jaw unclenched.", delay: 7000 },
            { text: "✨ You are completely relaxed. Picture a calm, peaceful place. Stay there. 🌊\n\nSweet dreams, " + displayName + ". 💜", delay: 5000 },
        ];
        let totalDelay = 0;
        sequence.forEach((step, index) => {
            totalDelay += step.delay;
            setTimeout(() => {
                if (index === 0) setIsTyping(false);
                addBotMessage(step.text);
                if (index === sequence.length - 1) {
                    setFlowState({ active: false, waitingForConsent: false });
                    setSuggestions(['Thank you', 'Sleep tips please', 'I still can\'t sleep']);
                }
            }, totalDelay);
        });
    };

    /* ── ASSESSMENT INSIGHT PANEL ── */
    const renderAssessmentBadge = () => {
        if (!assessment) return null;
        const severity = analyzeAssessmentSeverity(assessment);
        if (!severity) return null;
        const color = severity.overall === 'HIGH' ? '#FF7675' : severity.overall === 'MODERATE' ? '#FFB800' : '#00B894';
        const label = severity.overall === 'HIGH' ? 'High' : severity.overall === 'MODERATE' ? 'Moderate' : 'Good';
        return (
            <div style={{
                padding: '8px 14px', background: `${color}15`, borderRadius: '20px',
                display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: '700', color
            }}>
                <FaChartBar size={10} /> Wellness: {label}
            </div>
        );
    };

    const syncWithSupabase = async () => {
        if (!user) return;
        try {
            setIsTyping(true);
            const { supabase } = await import('../utils/supabase');
            const { data, error } = await supabase
                .from('chat_history')
                .select('messages')
                .eq('user_id', user._id)
                .single();

            if (data && !error) {
                const formattedHistory = data.messages.map(m => ({
                    sender: m.sender === 'user' ? 'user' : 'bot',
                    text: m.text
                }));
                setMessages(formattedHistory);
                addBotMessage("✨ I've successfully synced your history from the cloud!");
            } else {
                addBotMessage("☁️ No cloud history found to sync.");
            }
            setIsTyping(false);
        } catch (err) {
            console.error("Supabase sync failed:", err);
            setIsTyping(false);
        }
    };

    /* ── RENDER ── */
    return (
        <>
            {/* Floating Button */}
            {/* Floating Button */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed', bottom: '30px', right: '30px',
                    width: '70px', height: '70px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)',
                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 8px 30px rgba(255, 154, 158, 0.5)',
                    zIndex: 1000, transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    border: '4px solid white'
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1) translateY(0)'}
            >
                {isOpen ? <FaTimes size={28} color="#555" /> : (
                    <div style={{ position: 'relative' }}>
                        <FaRobot size={30} color="white" />
                        <span style={{
                            position: 'absolute', top: '-5px', right: '-5px',
                            width: '14px', height: '14px', background: '#00B894',
                            borderRadius: '50%', border: '2px solid white',
                            animation: 'pulseGreen 2s infinite'
                        }} />
                    </div>
                )}
            </div>

            {isOpen && (
                <div className="fade-in" style={{
                    position: 'fixed', bottom: '110px', right: '30px',
                    width: '420px', height: '680px', maxHeight: '82vh',
                    background: '#FFFFFF', borderRadius: '30px',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.18)',
                    display: 'flex', flexDirection: 'column', overflow: 'hidden',
                    zIndex: 1000, border: '1px solid #F0F3FF',
                    fontFamily: '"Outfit", sans-serif'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '18px 20px',
                        background: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '42px', height: '42px', background: 'rgba(255,255,255,0.9)',
                                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <FaRobot size={22} color="#FF9A9E" />
                            </div>
                            <div>
                                <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff', fontWeight: '800' }}>Aria — Wellness AI</h3>
                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <FaCircle size={7} color="#00B894" /> Online • Cloud Ready
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <button
                                onClick={syncWithSupabase}
                                style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '34px', height: '34px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                title="Sync with Cloud"
                            >
                                <FaBrain size={14} />
                            </button>
                            {renderAssessmentBadge()}
                            <button
                                onClick={() => setVoiceEnabled(!voiceEnabled)}
                                style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '34px', height: '34px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                title={voiceEnabled ? 'Mute Voice' : 'Enable Voice'}
                            >
                                {voiceEnabled ? <FaVolumeUp size={14} /> : <FaVolumeMute size={14} />}
                            </button>
                        </div>
                    </div>

                    {/* Assessment insight bar */}
                    {assessment && (
                        <div style={{
                            padding: '8px 16px', background: '#F8F9FF',
                            borderBottom: '1px solid #F0F3FF', display: 'flex', gap: '8px',
                            overflowX: 'auto', scrollbarWidth: 'none', fontSize: '0.72rem'
                        }}>
                            {assessment.breakdown && Object.entries(assessment.breakdown).map(([key, val]) => {
                                const pct = Math.round((val / 6) * 100);
                                const color = pct > 70 ? '#FF7675' : pct > 40 ? '#FFB800' : '#00B894';
                                return (
                                    <div key={key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '48px', gap: '2px' }}>
                                        <div style={{ width: '40px', height: '4px', background: '#EEE', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '4px' }} />
                                        </div>
                                        <span style={{ color: '#9BA4B4', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{key.slice(0, 4)}</span>
                                    </div>
                                );
                            })}
                            <span style={{ color: '#CBD5E0', fontSize: '0.65rem', alignSelf: 'center', marginLeft: 'auto', whiteSpace: 'nowrap' }}>From today's check-in</span>
                        </div>
                    )}

                    {/* Chat Area */}
                    <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', background: '#FAFBFF' }}>
                        {messages.map((msg, idx) => {
                            /* ── NORMAL MESSAGE BUBBLE ── safe-guard msg.text */
                            const safeText = msg.text || '';
                            return (
                                <div key={idx} style={{
                                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    background: msg.sender === 'user' ? 'linear-gradient(135deg, #6C63FF 0%, #5A52FF 100%)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : '#4A5568',
                                    padding: '12px 16px', borderRadius: msg.sender === 'user' ? '18px 18px 5px 18px' : '18px 18px 18px 5px',
                                    maxWidth: '88%', boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                    fontSize: '0.9rem', lineHeight: '1.55', animation: 'popIn 0.25s ease-out',
                                    border: msg.sender !== 'user' ? '1px solid #F0F3FF' : 'none'
                                }}>
                                    {safeText.split('\n').map((line, i) => (
                                        <p key={i} style={{ margin: '0', minHeight: '1em' }}>
                                            {line.split(/(https?:\/\/[^\s]+)/g).map((part, j) => {
                                                if (!part) return null;
                                                if (part.match(/^https?:\/\//)) {
                                                    return <a key={j} href={part} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>link</a>;
                                                }
                                                return part;
                                            })}
                                        </p>
                                    ))}
                                    {msg.suggestedAction && (
                                        <button
                                            onClick={() => navigate(msg.suggestedAction.path)}
                                            style={{
                                                marginTop: '12px',
                                                padding: '10px 18px',
                                                borderRadius: '15px',
                                                background: msg.sender === 'user' ? 'rgba(255,255,255,0.2)' : 'linear-gradient(135deg, #6C63FF 0%, #FF9A9E 100%)',
                                                border: 'none',
                                                color: 'white',
                                                fontSize: '0.85rem',
                                                fontWeight: '800',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                transition: 'all 0.3s ease',
                                                boxShadow: msg.sender === 'user' ? 'none' : '0 4px 15px rgba(108, 99, 255, 0.3)',
                                                transform: 'scale(1)'
                                            }}
                                            onMouseOver={e => {
                                                e.currentTarget.style.transform = 'scale(1.05)';
                                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(108, 99, 255, 0.4)';
                                            }}
                                            onMouseOut={e => {
                                                e.currentTarget.style.transform = 'scale(1)';
                                                e.currentTarget.style.boxShadow = msg.sender === 'user' ? 'none' : '0 4px 15px rgba(108, 99, 255, 0.3)';
                                            }}
                                        >
                                            {msg.suggestedAction.label}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', background: 'white', padding: '14px 18px', borderRadius: '18px 18px 18px 5px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #F0F3FF' }}>
                                <div className="typing-dots"><span /><span /><span /></div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions */}
                    {suggestions.length > 0 && (
                        <div style={{ padding: '8px 16px', display: 'flex', gap: '6px', overflowX: 'auto', background: '#FAFBFF', scrollbarWidth: 'none' }}>
                            {suggestions.map((s, i) => (
                                <button key={i} onClick={() => handleSend(null, s)} style={{
                                    padding: '6px 12px', borderRadius: '20px', background: 'white',
                                    border: '1px solid #E2E8F0', color: '#718096', fontSize: '0.75rem',
                                    whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all 0.2s', fontWeight: '600'
                                }}
                                    onMouseOver={e => { e.currentTarget.style.borderColor = '#FF9A9E'; e.currentTarget.style.color = '#FF9A9E'; }}
                                    onMouseOut={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#718096'; }}
                                >{s}</button>
                            ))}
                        </div>
                    )}

                    {/* Input */}
                    <form onSubmit={e => handleSend(e)} style={{ padding: '12px 15px', background: 'white', borderTop: '1px solid #F0F3FF', display: 'flex', gap: '8px' }}>
                        <input
                            type="text" value={input} onChange={e => setInput(e.target.value)}
                            placeholder="Type how you feel..."
                            style={{
                                flex: 1, padding: '11px 18px', borderRadius: '22px',
                                border: '1px solid #E2E8F0', outline: 'none',
                                fontSize: '0.9rem', background: '#F8F9FA', margin: 0
                            }}
                        />
                        <button
                            type="button"
                            onClick={toggleListening}
                            style={{
                                width: '42px', height: '42px', borderRadius: '50%',
                                background: isListening ? '#FF7675' : '#F0F3FF',
                                color: isListening ? 'white' : '#718096',
                                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', transition: 'all 0.2s', padding: 0
                            }}
                            title="Voice Input"
                        >
                            <FaMicrophone size={16} />
                        </button>
                        <button type="submit" disabled={!input.trim()} style={{
                            width: '42px', height: '42px', borderRadius: '50%',
                            background: input.trim() ? 'linear-gradient(135deg, #6C63FF, #FF9A9E)' : '#CBD5E0',
                            color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: input.trim() ? 'pointer' : 'default', transition: 'all(0.2s)', padding: 0
                        }}>
                            <FaPaperPlane size={16} />
                        </button>
                    </form>

                    <style>{`
                        .typing-dots { display:flex; gap:4px; }
                        .typing-dots span { width:6px; height:6px; background:#CBD5E0; border-radius:50%; animation:bounce 1.4s infinite ease-in-out both; }
                        .typing-dots span:nth-child(1) { animation-delay:-0.32s; }
                        .typing-dots span:nth-child(2) { animation-delay:-0.16s; }
                        @keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }
                        @keyframes popIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
                        @keyframes pulseGreen { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.3)} }
                    `}</style>
                </div>
            )}
        </>
    );
};

export default Chatbot;
