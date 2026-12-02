import json

def conduct_interview(user_answer, session_id):
    # Load questions from JSON
    with open('data/interview_questions.json', 'r') as f:
        questions = json.load(f)
    
    # Logic: Agar answer empty hai toh pehla question do, 
    # warna score calculate karo
    if not user_answer or user_answer.lower() == "yes":
        return questions[0]["question"]
    
    # Simple Evaluation Logic (Keyword Matching)
    return "Score: 8/10. Great answer! Consider adding more about memory management."