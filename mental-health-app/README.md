# 🌿 MindEase AI: Advanced Mental Health & Wellness Companion

MindEase is a full-stack, AI-powered mental health support application designed to provide emotional wellness tools, guided exercises, and a persistent AI companion named **Aria**. 

The platform combines modern psychological techniques with state-of-the-art AI to offer a safe space for emotional expression and stress management.

---

## 🚀 Key Modules & Features

### 🎙️ Aria: Voice Emotional Wellness Assistant (VEWA)
*   **AI Engine**: Powered by **OpenAI GPT-4o-mini** with an automated fallback to **Google Gemini** or local wellness logic if API quotas are exceeded.
*   **Dual-Database History**: Messages are synced in real-time to both **MongoDB** (local) and **Supabase Cloud** (backup).
*   **Cloud Recovery**: Automatically recovers chat history from Supabase if local data is cleared.
*   **Voice Integration**: Hands-free interaction via **Web Speech API** for voice recognition and **SpeechSynthesis** for natural spoken replies.
*   **Crisis Detection**: Real-time monitoring for high-risk keywords with immediate redirection to professional support resources.
*   **Emotion Engine**: Detects mood (Stress, Anxiety, Sadness, etc.) to offer tailored coping strategies.

### 🧘 Yoga & Physical Wellness
*   **30-Day Program**: A structured daily yoga program with 30 unique, high-quality verified asanas.
*   **Interactive Gallery**: A deep-dive gallery of yoga poses with benefits, breathing tips, and sanskrit names.
*   **Voice Guidance**: Step-by-step instructions delivered via voice to guide users through their flow.

### 🎨 Relax Zone & Hobbies
*   **Mindful Hobbies**: Dedicated sections for Photography (Mindful Lens), Painting (Creative Canvas), and Music.
*   **Wellness Assessment**: A multi-category assessment (Stress, Anxiety, Sleep, etc.) that visualizes your current state and informs the AI's behavior.
*   **Relaxation Tools**: Interactive cards and breathing guides to manage immediate stress.

---

## 🛠️ Tech Stack

**Frontend:**
*   React (Vite)
*   Vanilla CSS (Modern Design System)
*   Axios & React Icons
*   Supabase Client (Cloud Persistence)

**Backend:**
*   Node.js & Express
*   MongoDB & Mongoose
*   OpenAI SDK
*   Supabase SDK
*   Mem0 AI (Long-term memory integration)

---

## ⚙️ Installation & Setup

### 1. Prerequisite
Ensure you have **Node.js** and **MongoDB** installed and running on your local machine.

### 2. Clone and Install Dependencies
```powershell
# In the root directory
npm install

# Install Server dependencies
cd mental-health-app/server
npm install

# Install Client dependencies
cd ../client
npm install
```

### 3. Environment Configuration
Create/Update the following `.env` files with your keys:

**Backend (`mental-health-app/server/.env`):**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mental-health-db
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=sk-proj-...
SUPABASE_URL=https://...
SUPABASE_KEY=sb_publishable_...
MEM0_API_KEY=m0-...
```

**Frontend (`mental-health-app/client/.env`):**
```env
VITE_SUPABASE_URL=https://...
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sb_publishable_...
```

---

## 🏃 Running the Application

You can run both the frontend and backend simultaneously from the root directory:

```powershell
npm run dev
```

*   **Frontend**: [http://localhost:5173](http://localhost:5173)
*   **Backend**: [http://localhost:5000](http://localhost:5000)

---

## ☁️ Supabase Cloud Backup Setup
To enable the persistent cloud history, create a table in your Supabase project:
1.  **Table Name**: `chat_history`
2.  **Columns**: 
    *   `user_id`: text (Primary Key / Unique)
    *   `messages`: jsonb
    *   `updated_at`: timestamp

Once created, the app will automatically handle the synchronization.

---

## 🩺 Safety Disclaimer
MindEase is an AI-powered wellness tool and is **not** a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health providers with any questions you may have regarding a medical or mental health condition.
