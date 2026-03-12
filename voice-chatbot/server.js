const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Configuration
const MEMORY_FILE = path.join(__dirname, 'memory', 'chats.json');

// Ensure memory directory and file exist
if (!fs.existsSync(path.join(__dirname, 'memory'))) {
    fs.mkdirSync(path.join(__dirname, 'memory'));
}
if (!fs.existsSync(MEMORY_FILE)) {
    fs.writeFileSync(MEMORY_FILE, JSON.stringify([]));
}

// Supabase Setup
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

// OpenAI Setup
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'YOUR_OPENAI_API_KEY_HERE'
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.post('/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: "Message is required" });
    }

    try {
        console.log(`User: ${message}`);

        // 1. Read local history
        let history = JSON.parse(fs.readFileSync(MEMORY_FILE, 'utf8'));

        // ── Supabase Recovery Fallback ──
        // If local history is empty, try to recover from Supabase (using a default session ID)
        if (history.length === 0) {
            const { data, error } = await supabase
                .from('voice_chat_history')
                .select('messages')
                .eq('session_id', 'default_user')
                .single();

            if (data && !error) {
                console.log("📦 History recovered from Supabase cloud.");
                history = data.messages;
            }
        }

        // 2. Append User message
        history.push({ role: "user", content: message });

        // 3. Call OpenAI
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: history
        });

        const aiReply = completion.choices[0].message.content;
        console.log(`AI: ${aiReply}`);

        // 4. Append AI reply
        history.push({ role: "assistant", content: aiReply });

        // 5. Save back to local memory
        fs.writeFileSync(MEMORY_FILE, JSON.stringify(history, null, 2));

        // 6. Sync to Supabase cloud
        await supabase
            .from('voice_chat_history')
            .upsert({
                session_id: 'default_user',
                messages: history,
                updated_at: new Date()
            }, { onConflict: 'session_id' });

        // 7. Return response
        res.json({ reply: aiReply });

    } catch (error) {
        console.error("OpenAI API Error Details:", error);

        let friendlyMessage = "I'm still here — just had a bit of an issue communicating with my AI brain. Could you say that again?";
        if (error.message.includes("quota") || error.message.includes("429")) {
            friendlyMessage = "I'm currently resting my AI brain (Quota Exceeded). I'll be back at full strength soon! In the meantime, how are you feeling today?";
        }

        res.status(500).json({ error: friendlyMessage });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`AI Voice Chatbot running at http://localhost:${PORT}`);
});
