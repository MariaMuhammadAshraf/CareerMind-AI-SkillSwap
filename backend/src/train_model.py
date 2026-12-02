import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import joblib

# Sample Intent Dataset
data = {
    "text": [
        "Hi", "Hello", "Hey there", "Good morning",
        "I want to prepare for a python interview", "Help me prepare for interviews",
        "What are the python interview questions", "Tell me about python lists and tuples",
        "What is machine learning", "Explain linear regression",
        "How to write a resume", "Can you check my resume",
        "Give me career advice", "How to become a software engineer",
        "Start a mock interview", "Take my interview",
        "Recommend me some skills", "What should I learn for backend development",
        "How to find a job", "Job search tips",
        "Bye", "Goodbye", "See you later",
        "What can you do", "Tell me about yourself"
    ],
    "intent": [
        "greeting", "greeting", "greeting", "greeting",
        "interview_preparation", "interview_preparation",
        "python_questions", "python_questions",
        "machine_learning", "machine_learning",
        "resume_help", "resume_help",
        "career_advice", "career_advice",
        "mock_interview", "mock_interview",
        "skill_recommendation", "skill_recommendation",
        "job_search", "job_search",
        "goodbye", "goodbye", "goodbye",
        "general_question", "general_question"
    ]
}

os.makedirs("data", exist_ok=True)
os.makedirs("models", exist_ok=True)

df = pd.DataFrame(data)
df.to_csv("data/intents.csv", index=False)

# Vectorization & Training
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df["text"])
y = df["intent"]

model = LogisticRegression()
model.fit(X, y)

# Save Model & Vectorizer
joblib.dump(model, "models/intent_classifier.pkl")
joblib.dump(vectorizer, "models/tfidf_vectorizer.pkl")

print("Model trained and saved successfully!")