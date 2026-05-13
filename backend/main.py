from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db, save_checkin, get_recent_checkins
from models import CheckIn, InsightsResponse, AskAIRequest, AskAIResponse
from ai_engine import analyze_trends, analyze_caregiver_stress
import uvicorn
from datetime import datetime

app = FastAPI(title="CAREPATH.AI API")

# Setup CORS for local React development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

@app.post("/api/checkin")
def create_checkin(data: CheckIn):
    save_checkin(data.dict())
    return {"status": "success"}

@app.get("/api/insights", response_model=InsightsResponse)
def get_insights():
    checkins = get_recent_checkins(7)
    
    # If no data, return default
    if not checkins:
        return {
            "trends": [],
            "guidance": {
                "status": "stable",
                "message": "Complete a check-in to see insights.",
                "explanation": "Waiting for data."
            },
            "caregiver_wellness": "Stable"
        }
        
    guidance = analyze_trends(checkins)
    wellness = analyze_caregiver_stress(checkins)
    
    # Format trends for Recharts (reverse to get chronological order)
    trends = []
    days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    
    for c in reversed(checkins):
        try:
            # Safely parse the timestamp or just use a generic 'Day' if it fails
            dt = datetime.strptime(c['timestamp'], "%Y-%m-%d %H:%M:%S.%f")
            day_name = days[dt.weekday()]
        except:
            day_name = "Day"
            
        trends.append({
            "day": day_name,
            "appetite": c['appetite'],
            "sleep": c['sleep'],
            "mood": c['mood']
        })

    return {
        "trends": trends,
        "guidance": guidance,
        "caregiver_wellness": wellness
    }

@app.post("/api/ask-ai", response_model=AskAIResponse)
def ask_ai(request: AskAIRequest):
    """AI Q&A endpoint for caregiving questions"""
    question = request.question.lower()
    
    # Knowledge base with caregiving advice
    knowledge_base = {
        'pain': {
            'answer': 'For managing patient pain: 1) Regular pain assessment using pain scales (0-10) 2) Non-pharmacological approaches like gentle movement, warm compresses, massage 3) Comfort positioning and support 4) Prescribed medications as directed 5) Monitor for patterns in pain timing. Always consult healthcare providers for personalized guidance.',
            'confidence': 88
        },
        'sleep': {
            'answer': 'To improve sleep quality for patients: 1) Maintain consistent sleep/wake schedules 2) Create a calm, cool, dark environment 3) Reduce screen time 1-2 hours before bed 4) Use relaxing routines (gentle music, meditation) 5) Avoid caffeine late in day 6) Consult doctor if insomnia persists.',
            'confidence': 85
        },
        'nutrition': {
            'answer': 'Nutrition tips for caregiving: 1) Offer varied, nutrient-rich foods at regular times 2) Small, frequent meals if appetite is low 3) Keep patient hydrated (water, herbal tea, broths) 4) Respect dietary preferences and restrictions 5) Make mealtimes pleasant and social 6) Consult a dietitian for special dietary needs.',
            'confidence': 86
        },
        'stress': {
            'answer': 'Managing caregiver stress: 1) Take regular breaks and practice self-care 2) Exercise and move your body daily 3) Practice meditation or deep breathing 4) Seek support from family, friends, or support groups 5) Set realistic expectations and boundaries 6) Talk to a counselor if needed 7) Remember: Your wellbeing is important too!',
            'confidence': 89
        },
        'exercise': {
            'answer': 'Safe exercise for patients: 1) Start slowly and gradually increase activity 2) Include gentle stretching and range-of-motion exercises 3) Walking is excellent for most patients 4) Always warm up and cool down 5) Stop immediately if pain occurs 6) Consult doctor before starting new exercise programs.',
            'confidence': 84
        },
        'diet': {
            'answer': 'Dietary management: 1) Balance proteins, carbs, and healthy fats 2) Include plenty of fruits and vegetables 3) Ensure adequate fiber for digestion 4) Limit sugar and processed foods 5) Encourage hydration 6) Adapt foods for difficulty swallowing if needed 7) Consult a healthcare provider for medical nutrition therapy.',
            'confidence': 85
        },
        'medication': {
            'answer': 'Medication management tips: 1) Keep a detailed medication schedule 2) Use pill organizers or reminders 3) Store medications safely away from children/pets 4) Never skip doses without medical advice 5) Monitor for side effects and report to doctor 6) Keep updated medication list at all times 7) Ask pharmacist about drug interactions.',
            'confidence': 87
        },
        'hygiene': {
            'answer': 'Personal hygiene care: 1) Daily bathing or sponging as tolerated 2) Oral care twice daily 3) Hand washing before meals and after bathroom 4) Nail care and skin inspection 5) Change clothes daily if possible 6) Use moisturizers for dry skin 7) Help with toileting and incontinence care as needed.',
            'confidence': 86
        },
        'mood': {
            'answer': 'Supporting emotional wellbeing: 1) Encourage social connection and conversation 2) Engage in activities they enjoy 3) Provide reassurance and emotional support 4) Listen without judgment 5) Recognize signs of depression/anxiety 6) Encourage professional help if needed 7) Spend quality time together.',
            'confidence': 83
        },
        'default': {
            'answer': 'I\'m here to help with caregiving questions. Feel free to ask about patient care, nutrition, exercise, medication management, stress relief, hygiene, emotional support, or any other caregiver concerns. For medical emergencies, always contact healthcare professionals.',
            'confidence': 75
        }
    }
    
    # Find best matching answer
    answer_info = knowledge_base['default']
    for key, info in knowledge_base.items():
        if key != 'default' and key in question:
            answer_info = info
            break
    
    return AskAIResponse(
        answer=answer_info['answer'],
        confidence=answer_info['confidence']
    )

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
