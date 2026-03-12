require('dotenv').config();
const OpenAI = require("openai");

async function testOpenAI() {
    const apiKey = process.env.OPENAI_API_KEY;
    console.log('Testing OpenAI API with key:', apiKey ? 'Key found (starts with ' + apiKey.substring(0, 7) + '...)' : 'Key NOT found');

    if (!apiKey) return;

    try {
        const openai = new OpenAI({ apiKey });
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: "Hello!" }],
        });
        console.log('Response:', completion.choices[0].message.content);
        console.log('✅ OpenAI API is working!');
    } catch (error) {
        console.error('❌ OpenAI API Error:', error.message);
    }
}

testOpenAI();
