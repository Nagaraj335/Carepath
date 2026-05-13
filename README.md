# CAREPATH.AI 🌟
*“Supporting the people who support patients.”*

**CAREPATH.AI** is an AI-powered care navigation and early-awareness support platform designed for family caregivers, especially in underserved communities. 

This hackathon MVP demonstrates a calm, accessible, non-alarming UI paired with a **Hybrid AI Engine** (Rule-based + ML pattern analysis) to help caregivers track gradual health trends without the panic of medical diagnosis.

---

## 🚀 Features
- **Daily Caregiver Check-ins**: Intuitive sliders and emojis for tracking sleep, appetite, pain, and mood.
- **Voice Note Input**: Speak naturally, and the AI extracts key metrics (simulated for MVP).
- **Hybrid AI Engine**: Evaluates multiple days of data before triggering "attention" flags. Prevents fear-based language.
- **Insights Dashboard**: Visual trends via Recharts. No red "danger" screens—only stable green, monitor yellow, and attention orange.
- **Explainable AI**: "Why this suggestion?" button builds trust by transparently explaining the AI's logic.

---

## 🛠 Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS + Recharts + Lucide Icons
- **Backend**: Python FastAPI
- **Database**: SQLite (Simulating Supabase for this local MVP)
- **AI**: Rule-Based Thresholds & Pattern matching mock logic

---

## 💻 Local Setup Instructions

### 1. Start the Backend (FastAPI)
The backend runs on Python and uses a local SQLite database (`carepath.db`) so it works instantly without API keys.
```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\Activate.ps1
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
# (or if no requirements.txt, run: pip install fastapi uvicorn pydantic sqlalchemy)

uvicorn main:app --reload
```
The API will be available at: http://localhost:8000

### 2. Start the Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
The UI will be available at: http://localhost:5173

---

## 🧠 Ethical AI Principles Implemented
- **No Diagnosis**: We explicitly state this tool is for early-awareness, not medical advice.
- **Emotional Safety**: UI colors and wording are designed to reduce caregiver stress.
- **Explainability**: AI decisions are exposed to the user so they are not a "black box."
- **Burnout Prevention**: The platform tracks caregiver wellness alongside patient health.
