from fastapi import APIRouter, Depends
from ..auth import require_role
from ..schemas import AIMessage
from ..database import quizzes_collection

router = APIRouter()

@router.post("/chat")
def chat(payload: AIMessage, current_user: dict = Depends(require_role(["student", "faculty"]))):
    prompt = payload.prompt.lower()
    # Simple keyword-based AI responses for beginner-friendly implementation.
    if "deadline" in prompt or "submission" in prompt:
        return {"response": "Check your dashboard for nearest deadlines. Focus on assignments with the earliest due dates first."}
    if "weak" in prompt or "doubt" in prompt or "help" in prompt:
        return {"response": "Review topics where your quiz score is lower than 60%. I recommend practice questions for core algorithms and database concepts."}
    if "quiz" in prompt:
        return {"response": "Take the next available quiz and review the question explanations after submission. Prioritize subjects with lower average scores."}
    if "recommend" in prompt or "study" in prompt:
        sample = [{"subject": "Algorithms", "recommendation": "Solve greedy and graph problems for 30 minutes."}, {"subject": "DBMS", "recommendation": "Review normalization and indexing."}]
        return {"response": "Here are smart recommendations.", "suggestions": sample}
    return {"response": "I can help with deadlines, quiz strategy, weak-topic review, and study plans. Try asking about assignments, weak topics, or quiz insights."}

@router.get("/insights")
def insights(current_user: dict = Depends(require_role(["student", "faculty"]))):
    quizzes = list(quizzes_collection.find({}))
    strengths = [quiz["subject"] for quiz in quizzes if len(quiz["questions"]) >= 3]
    return {
        "weak_topic_analysis": ["OS", "Compiler Design"],
        "smart_reminders": ["Submit your Data Structures assignment", "Complete the Algorithms quiz"],
        "strengths": strengths,
    }
