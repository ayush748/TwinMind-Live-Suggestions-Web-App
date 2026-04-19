# 🎙️ TwinMind: AI Meeting Copilot

TwinMind is a high-performance, real-time meeting intelligence platform. It listens to live audio, generates contextual insights as the conversation happens, and provides deep-dive assistance through an integrated AI chat interface.

Built as a technical evaluation of **real-time prompt engineering**, **low-latency full-stack architecture**, and **context-aware AI assistance**.

---

## ⚡ Core Features

### 🎤 1. Real-Time Transcription (Left)
- **Ultra-Low Latency:** Uses **Groq's Whisper Large V3** for near-instant speech-to-text.
- **Smart Chunking:** Audio is captured and processed in optimized intervals (~30s) to balance context and speed.
- **Dynamic Interface:** Auto-scrolling transcript panel ensures you never lose track of the current speaker.

### 💡 2. Live Insights Engine (Middle)
- **Continuous Contextualization:** Automatically refreshes every ~30 seconds to analyze the latest transcript segments.
- **Varied Suggestion Triads:** Generates exactly 3 fresh, diverse insights:
  - **Questions:** Strategic probes to move meetings forward.
  - **Fact-Checks:** Real-time verification of claims and dates.
  - **Talking Points:** New perspectives or missed topics.
  - **Action Items:** Concrete follow-ups identified from speech.
- **Persistence:** New insights stack at the top, while older batches remain accessible for scroll-back reference.

### 💬 3. Deep-Dive Chat (Right)
- **One-Tap Expansion:** Click any suggestion card to trigger a detailed AI response.
- **Global Context:** The Chat Engine uses the *entire* meeting transcript to provide accurate, multi-turn answers.
- **Natural Interaction:** Supports manual user queries alongside suggestion-triggered responses.

### 📤 4. Intelligent Export
- **Session Persistence:** One-click download of the entire meeting history.
- **Structured Data:** Includes full transcript, every suggestion batch (with metadata), and complete chat logs with timestamps.

---

## 🏗️ Technical Stack

- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS + Glassmorphism for a premium, professional aesthetic.
- **Animations:** GSAP & Framer Motion for smooth, hardware-accelerated UI transitions.
- **AI Infrastructure (Groq Cloud):**
  - **Whisper Large V3:** Industry-leading audio transcription speed.
  - **GPT-OSS 120B / Llama 3.3 70B:** High-temperature reasoning for creative and logical suggestions.
- **Client State:** React Context API for predictable real-time data flow.

---

## 🧠 Prompt Engineering Strategy

Our "Intelligence Engine" uses a multi-tiered prompting strategy to ensure high-value output during live conversations:

1. **The Sliding Window (Live Suggestions):**
   - **Strategy:** We pass the most recent 10-15 transcript segments.
   - **Goal:** Immediacy. By limiting context to the "now," we ensure suggestions are hyper-relevant to the *active* topic rather than being buried in old meeting history.
   - **Quality Control:** Strict JSON schema forcing with built-in escape character handling to prevent parsing errors during live streams.

2. **The Global Context (Detailed Answers):**
   - **Strategy:** We pass the *entire* historical transcript.
   - **Goal:** Accuracy. When a user clicks a suggestion, the AI becomes an expert on the *entire* meeting, allowing it to reference points made 20 minutes ago to answer a question now.

---

## 🛠️ Installation & Setup

### 1. Clone & Install
```bash
git clone https://github.com/your-username/twin-mind.git
cd twin-mind
npm install
```

### 2. Configure Environment
Create a `.env.local` or simply use the **Settings** panel within the app to add your:
- `GROQ_API_KEY`

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📈 Performance & Latency
- **TTR (Time-to-Refresh):** Suggestions render within <1.5s of audio chunking thanks to Groq's high TPS.
- **Chat Speed:** Streaming-like feel with optimized context windows.

---

## ⚖️ Tradeoffs & Decisions
- **No Database:** Per functional requirements, focusing on session-based volatility to maximize speed and privacy.
- **Whisper Chunking:** Chosen 30s as the sweet spot between transcription accuracy (Whisper prefers context) and user-perceived speed.

## Video
https://drive.google.com/file/d/1a83FtvW91x8M-Fk0IvNJNrTzvu1Kv6za/view?usp=sharing

Developed with ❤️ for the TwinMind Engineering Team.
