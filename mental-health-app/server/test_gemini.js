require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testGemini() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('Testing Gemini API with key:', apiKey ? 'Key found (starts with ' + apiKey.substring(0, 5) + '...)' : 'Key NOT found');

    if (!apiKey) return;

    const modelsToTry = [
        "gemini-1.5-flash-latest",
        "gemini-1.5-flash-001",
        "gemini-1.5-flash-002",
        "gemini-1.5-pro-latest",
        "gemini-1.5-flash",
        "models/gemini-1.5-flash",
        "gemini-pro"
    ];

    for (const modelName of modelsToTry) {
        try {
            console.log(`Trying model: ${modelName}...`);
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello!");
            console.log(`✅ ${modelName} works! Response:`, result.response.text().substring(0, 50));
            return;
        } catch (error) {
            console.error(`❌ ${modelName} failed:`, error.status || error.message);
        }
    }
}

testGemini();
