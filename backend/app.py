 

# import os
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from google import genai
# from textblob import TextBlob
 
# app = Flask(__name__)
# CORS(app)

# client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))
# GEMINI_MODEL = "gemini-3.5-flash"

# interview_sessions = {}

# def analyze_sentiment(text):
#     try:
#         analysis = TextBlob(text)
#         if analysis.sentiment.polarity > 0.1:
#             return "Positive"
#         elif analysis.sentiment.polarity < -0.1:
#             return "Negative"
#         else:
#             return "Neutral"
#     except:
#         return "Neutral"

# @app.route("/chat", methods=["POST"])
# def chat():
#     data = request.json
#     user_message = data.get("message", "").strip()
#     session_id = data.get("session_id", "default_user")
    
#     if not user_message:
#         return jsonify({"error": "Message is required"}), 400

#     sentiment = analyze_sentiment(user_message)
#     print(f"User Sentiment: {sentiment}")
#     msg_lower = user_message.lower()

#     bot_response = ""
#     predicted_intent = "general_question"

#     # ---------------------------------------------------------
#     # 1. Exit / Quit Interview Session
#     # ---------------------------------------------------------
#     if any(word in msg_lower for word in ["exit", "quit", "stop", "end interview"]):
#         if session_id in interview_sessions:
#             del interview_sessions[session_id]
#         return jsonify({
#             "intent": "general_question",
#             "sentiment": sentiment,
#             "response": "Session has been safely ended. How else can I assist you with your career or skill-swap goals today?"
#         })

#     # ---------------------------------------------------------
#     # 2. Resume / Portfolio Review (NEW FEATURE)
#     # ---------------------------------------------------------
#     if "review my resume" in msg_lower or "ats score" in msg_lower:
#         prompt = f"Act as an expert career coach and ATS (Applicant Tracking System) optimizer. Analyze the following resume/portfolio text and provide: 1. An estimated ATS compatibility score (out of 100). 2. Specific keywords to add. 3. Constructive feedback for improvement. \n\nContent: {user_message}"
#         try:
#             response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
#             bot_response = response.text
#         except Exception as e:
#            print("🚨 ASAL ERROR TERMINAL MEIN YEH HAI:", str(e))
#            bot_response = f"API Error: {str(e)}"
#            predicted_intent = "skill_recommendation"
        
#         return jsonify({"intent": "resume_review", "sentiment": sentiment, "response": bot_response})

#     # ---------------------------------------------------------
#     # 3. Start a New Mock Interview Session
#     # ---------------------------------------------------------
#     if any(phrase in msg_lower for phrase in ["start a mock interview", "take my interview", "mock interview"]):
#         prompt = f"You are a professional technical interviewer. Welcome the candidate warmly and ask the FIRST technical interview question tailored to: {user_message}."
#         try:
#             response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
#             bot_response = response.text
#         except Exception as e:
#             bot_response = f"Welcome to your Mock Interview! Let's begin with the first technical challenge regarding {user_message}: Can you explain the core architecture and design patterns used in it?"

#         interview_sessions[session_id] = {"count": 1, "current_question": bot_response}
        
#         return jsonify({
#             "intent": "mock_interview",
#             "sentiment": sentiment,
#             "response": f"🚀 **Mock Interview Session Started** (Type 'exit' anytime to quit).\n\n{bot_response}"
#         })

#     # ---------------------------------------------------------
#     # 4. Active Mock Interview Flow
#     # ---------------------------------------------------------
#     if session_id in interview_sessions:
#         session_data = interview_sessions[session_id]
#         question_count = session_data["count"]
#         last_question = session_data["current_question"]
        
#         if question_count >= 5:
#             del interview_sessions[session_id]
#             return jsonify({
#                 "intent": "mock_interview",
#                 "sentiment": sentiment,
#                 "response": "🎉 **Mock Interview Completed!** You have successfully answered all rounds. Excellent preparation—keep refining your skills!"
#             })

#         prompt = f"You are an expert technical interviewer. Evaluate the candidate's answer professionally with constructive feedback (scored out of 10), and then ask the NEXT technical interview question.\n\nPrevious Question: {last_question}\nCandidate's Answer: {user_message}"
#         try:
#             response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
#             bot_response = response.text
#             session_data["count"] += 1
#             session_data["current_question"] = bot_response
#         except Exception as e:
#             bot_response = "Good effort on that answer! Let's move forward to the next technical challenge."

#         return jsonify({"intent": "mock_interview", "sentiment": sentiment, "response": bot_response})

#     # ---------------------------------------------------------
#     # 5. Skill Recommendations & Resource Links
#     # ---------------------------------------------------------
#     if any(k in msg_lower for k in ["recommend", "skills", "youtube", "tutorials", "documentation", "links", "development", "mern", "wordpress"]):
#         prompt = f"You are CareerMind AI & SkillSwap Coach. Provide expert guidance and live official markdown resource links relevant to: {user_message}."
#         try:
#             response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
#             bot_response = response.text
#             predicted_intent = "skill_recommendation"
#         except Exception as e:
#             print("🚨 SKILL RECOMMENDATION ERROR:", str(e))
#             bot_response = f"AI Generation Failed. Error: {str(e)}"
#             predicted_intent = "skill_recommendation"

#         return jsonify({"intent": predicted_intent, "sentiment": sentiment, "response": bot_response})

#     # ---------------------------------------------------------
#     # 6. CR Credits & Platform Management
#     # ---------------------------------------------------------
#     if any(c in msg_lower for c in ["credit", "cr", "earn", "manage", "balance"]):
#         bot_response = (
#             "💳 **CR Credits & Platform Economy Guide (125 CR Balance):**\n\n"
#             "* **Earn:** Offer your expertise via 'Offer Skill'.\n"
#             "* **Spend:** Use CR to book 1-on-1 mentoring or mock reviews.\n"
#             "* **Status:** Your current balance is 125 CR."
#         )
#         return jsonify({"intent": "credit_management", "sentiment": sentiment, "response": bot_response})

#     # ---------------------------------------------------------
#     # 7. Default General LLM Fallback
#     # ---------------------------------------------------------
#     try:
#         response = client.models.generate_content(
#             model=GEMINI_MODEL,
#             contents=f"You are CareerMind AI & SkillSwap Coach. Answer this query professionally: {user_message}",
#         )
#         bot_response = response.text
#         predicted_intent = "llm_fallback"
#     except:
#         bot_response = f"I am your CareerMind AI Coach! How can I support your journey today?"
#         predicted_intent = "general_question"

#     return jsonify({"intent": predicted_intent, "sentiment": sentiment, "response": bot_response})

# if __name__ == "__main__":
#     app.run(debug=True, port=5000)






import os
import time
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from textblob import TextBlob

app = Flask(__name__)
CORS(app)

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

# Primary aur Fallback models (agar ek busy ho toh dusra automatically chalega)
PRIMARY_MODEL = "gemini-3.5-flash"
FALLBACK_MODEL = "gemini-2.5-flash"

interview_sessions = {}

def generate_ai_response(prompt, fallback_text):
    """
    Production helper: Automatic retry + fallback model handling.
    Raw errors sirf server logs mein print honge, frontend par clean message jayega.
    """
    models_to_try = [PRIMARY_MODEL, FALLBACK_MODEL]
    
    for model_name in models_to_try:
        for attempt in range(2):  # Har model par 2 attempts
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt
                )
                if response and response.text:
                    return response.text
            except Exception as e:
                print(f"[SERVER LOG] Model {model_name} (Attempt {attempt + 1}) failed: {str(e)}")
                time.sleep(1)  # 1 second wait before retry
                
    return fallback_text

def analyze_sentiment(text):
    try:
        analysis = TextBlob(text)
        if analysis.sentiment.polarity > 0.1:
            return "Positive"
        elif analysis.sentiment.polarity < -0.1:
            return "Negative"
        else:
            return "Neutral"
    except Exception:
        return "Neutral"

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json or {}
    user_message = data.get("message", "").strip()
    session_id = data.get("session_id", "default_user")
    
    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    sentiment = analyze_sentiment(user_message)
    print(f"User Sentiment: {sentiment}")
    msg_lower = user_message.lower()

    bot_response = ""
    predicted_intent = "general_question"

    # ---------------------------------------------------------
    # 1. Exit / Quit Interview Session
    # ---------------------------------------------------------
    if any(word in msg_lower for word in ["exit", "quit", "stop", "end interview"]):
        if session_id in interview_sessions:
            del interview_sessions[session_id]
        return jsonify({
            "intent": "general_question",
            "sentiment": sentiment,
            "response": "Session has been safely ended. How else can I assist you with your career or skill-swap goals today?"
        })

    # ---------------------------------------------------------
    # 2. Resume / Portfolio Review
    # ---------------------------------------------------------
    if "review my resume" in msg_lower or "ats score" in msg_lower:
        prompt = (
            "Act as an expert career coach and ATS (Applicant Tracking System) optimizer. "
            "Analyze the following resume/portfolio text and provide: "
            "1. An estimated ATS compatibility score (out of 100). "
            "2. Specific keywords to add. "
            "3. Constructive feedback for improvement. \n\n"
            f"Content: {user_message}"
        )
        fallback = (
            "📄 **Resume Review Queued:** Our AI analysis engine is currently experiencing high traffic. "
            "Please paste your resume text again in a few moments, or explore peer resume reviews in the SkillSwap marketplace!"
        )
        bot_response = generate_ai_response(prompt, fallback)
        return jsonify({"intent": "resume_review", "sentiment": sentiment, "response": bot_response})

    # ---------------------------------------------------------
    # 3. Start a New Mock Interview Session
    # ---------------------------------------------------------
    if any(phrase in msg_lower for phrase in ["start a mock interview", "take my interview", "mock interview"]):
        prompt = (
            "You are a professional technical interviewer. Welcome the candidate warmly "
            f"and ask the FIRST technical interview question tailored to: {user_message}."
        )
        fallback = (
            f"Welcome to your Mock Interview! Let's begin with the first technical challenge regarding {user_message}: "
            "Can you explain the core architecture and design patterns used in it?"
        )
        bot_response = generate_ai_response(prompt, fallback)
        interview_sessions[session_id] = {"count": 1, "current_question": bot_response}
        
        return jsonify({
            "intent": "mock_interview",
            "sentiment": sentiment,
            "response": f"🚀 **Mock Interview Session Started** (Type 'exit' anytime to quit).\n\n{bot_response}"
        })

    # ---------------------------------------------------------
    # 4. Active Mock Interview Flow
    # ---------------------------------------------------------
    if session_id in interview_sessions:
        session_data = interview_sessions[session_id]
        question_count = session_data["count"]
        last_question = session_data["current_question"]
        
        if question_count >= 5:
            del interview_sessions[session_id]
            return jsonify({
                "intent": "mock_interview",
                "sentiment": sentiment,
                "response": "🎉 **Mock Interview Completed!** You have successfully answered all rounds. Excellent preparation—keep refining your skills!"
            })

        prompt = (
            "You are an expert technical interviewer. Evaluate the candidate's answer professionally "
            "with constructive feedback (scored out of 10), and then ask the NEXT technical interview question.\n\n"
            f"Previous Question: {last_question}\nCandidate's Answer: {user_message}"
        )
        fallback = "Good effort on that answer! Let's move forward—how would you optimize performance and handle edge cases in a real-world scenario?"
        bot_response = generate_ai_response(prompt, fallback)
        
        session_data["count"] += 1
        session_data["current_question"] = bot_response
        return jsonify({"intent": "mock_interview", "sentiment": sentiment, "response": bot_response})

    # ---------------------------------------------------------
    # 5. Skill Recommendations & Resource Links
    # ---------------------------------------------------------
    if any(k in msg_lower for k in ["recommend", "skills", "youtube", "tutorials", "documentation", "links", "development", "mern", "wordpress"]):
        prompt = (
            "You are CareerMind AI & SkillSwap Coach. Provide expert guidance "
            f"and live official markdown resource links relevant to: {user_message}."
        )
        fallback = (
            "✨ **Top Recommended Learning Resources:**\n\n"
            "* **Web & Full-Stack:** [MDN Web Docs](https://mozilla.org) & [freeCodeCamp](https://freecodecamp.org)\n"
            "* **AI & Python:** [Python Official Docs](https://python.org) & [Google AI for Developers](https://google.dev)\n"
            "* **Live Mentorship:** Check out **Explore Live Peer Skills** above to swap skills directly with mentors!"
        )
        bot_response = generate_ai_response(prompt, fallback)
        return jsonify({"intent": "skill_recommendation", "sentiment": sentiment, "response": bot_response})

    # ---------------------------------------------------------
    # 6. CR Credits & Platform Management
    # ---------------------------------------------------------
    if any(c in msg_lower for c in ["credit", "cr", "earn", "manage", "balance"]):
        bot_response = (
            "💳 **CR Credits & Platform Economy Guide (125 CR Balance):**\n\n"
            "* **Earn:** Offer your expertise via 'Offer Skill'.\n"
            "* **Spend:** Use CR to book 1-on-1 mentoring or mock reviews.\n"
            "* **Status:** Your current balance is 125 CR."
        )
        return jsonify({"intent": "credit_management", "sentiment": sentiment, "response": bot_response})

    # ---------------------------------------------------------
    # 7. Default General LLM Fallback
    # ---------------------------------------------------------
    prompt = f"You are CareerMind AI & SkillSwap Coach. Answer this query professionally: {user_message}"
    fallback = "I am your CareerMind AI Coach! Our AI servers are currently experiencing heavy traffic—please try your question again in a few seconds, or explore our live peer skill swaps above."
    
    bot_response = generate_ai_response(prompt, fallback)
    return jsonify({"intent": "llm_fallback", "sentiment": sentiment, "response": bot_response})

if __name__ == "__main__":
    app.run(debug=False, port=5000)

