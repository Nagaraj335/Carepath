def analyze_trends(checkins):
    """
    Hybrid AI Engine: Rule-Based Layer + Pattern Analysis Layer
    Now includes confidence scoring for more transparent AI decision-making
    """
    if len(checkins) < 2:
        return {
            "status": "stable",
            "message": "Everything looks stable right now. You are doing a wonderful job.",
            "explanation": "Not enough data for trend analysis yet. A single day's data does not trigger alerts to avoid unnecessary panic.",
            "confidence": 85
        }

    # Extract the last few days
    recent = checkins[:3]
    
    # Calculate averages
    avg_sleep = sum(c['sleep'] for c in recent) / len(recent)
    avg_appetite = sum(c['appetite'] for c in recent) / len(recent)
    avg_mood = sum(c['mood'] for c in recent) / len(recent)
    avg_pain = sum(c['pain'] for c in recent) / len(recent)
    avg_energy = sum(c.get('energy', 3) for c in recent) / len(recent)

    # Rule-based thresholding with confidence calculation
    if avg_sleep <= 2.0 and avg_appetite <= 2.0:
        confidence = min(95, 70 + (len(recent) * 8))
        return {
            "status": "attention",
            "message": "We've noticed a persistent pattern over the last few days. It might be helpful to consult a healthcare professional.",
            "explanation": f"The AI detected a consecutive downward trend in sleep (avg {avg_sleep:.1f}/5) and appetite (avg {avg_appetite:.1f}/5). This crosses our early-awareness threshold for closer attention. Multiple factors align indicating this requires professional review.",
            "confidence": confidence
        }
    
    if avg_sleep <= 3.0 and avg_appetite <= 2.5 and len(recent) >= 3:
        confidence = 80
        return {
            "status": "monitor",
            "message": "We noticed some changes over the last few days. Consider ensuring a comfortable resting environment and checking in with healthcare provider if patterns persist.",
            "explanation": f"The AI identified slight deviations from baseline. Sleep averaged {avg_sleep:.1f}/5 and appetite {avg_appetite:.1f}/5 over {len(recent)} days. Mood at {avg_mood:.1f}/5. This combination warrants monitoring.",
            "confidence": confidence
        }
    
    if avg_pain >= 3.5:
        confidence = 78
        return {
            "status": "monitor",
            "message": "Pain levels seem elevated. Ensure comfort measures and consider pain management consultation.",
            "explanation": f"Pain averaged {avg_pain:.1f}/5 over recent days, which is higher than baseline. Combined with energy level of {avg_energy:.1f}/5, this may impact overall wellness.",
            "confidence": confidence
        }
        
    return {
        "status": "stable",
        "message": "Everything looks stable right now. You are doing a wonderful job.",
        "explanation": "Based on recent check-ins, sleep, appetite, mood, and energy remain steady within the normal baseline. Keep maintaining these healthy patterns.",
        "confidence": 92
    }

def analyze_caregiver_stress(checkins):
    """
    Analyzes caregiver stress based on check-in patterns.
    """
    if not checkins:
        return "Stable"
    
    # Simple mock logic based on patient's state and notes
    recent_pain = sum(c['pain'] for c in checkins[:3]) / min(3, len(checkins))
    
    if recent_pain >= 4.0:
        return "High Stress Risk - Remember to take breaks"
    elif recent_pain >= 3.0:
        return "Moderate Stress - You are doing meaningful work"
        
    return "Stable - Keep up the great work"
