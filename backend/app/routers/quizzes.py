from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from ..auth import require_role
from ..schemas import QuizCreate
from ..database import quizzes_collection, notifications_collection
from datetime import datetime

router = APIRouter()

@router.post("/create")
def create_quiz(payload: QuizCreate, current_user: dict = Depends(require_role(["faculty"]))):
    quiz = {
        "title": payload.title,
        "subject": payload.subject,
        "duration_minutes": payload.duration_minutes,
        "questions": payload.questions,
        "created_by": current_user["email"],
        "created_at": datetime.utcnow().isoformat(),
    }
    result = quizzes_collection.insert_one(quiz)
    notifications_collection.insert_one({
        "title": "Quiz Scheduled",
        "message": f"Quiz '{payload.title}' has been created for {payload.subject}.",
        "priority": 2,
        "category": "quiz",
        "timestamp": datetime.utcnow().isoformat(),
        "user_email": "student@university.edu",
        "created_by": current_user["email"],
    })
    return {"quiz_id": str(result.inserted_id)}

@router.get("/list")
def list_quizzes(current_user: dict = Depends(require_role(["student", "faculty"]))):
    quizzes = list(quizzes_collection.find({}))
    return {"quizzes": quizzes}

@router.post("/submit/{quiz_id}")
def submit_quiz(quiz_id: str, answers: dict, current_user: dict = Depends(require_role(["student"]))):
    if not ObjectId.is_valid(quiz_id):
        raise HTTPException(status_code=400, detail="Invalid quiz ID")
    quiz = quizzes_collection.find_one({"_id": ObjectId(quiz_id)})
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    correct = 0
    for index, question in enumerate(quiz["questions"]):
        submitted_answer = answers.get(str(index))
        if submitted_answer == question.get("correct_option"):
            correct += 1
    score = int((correct / len(quiz["questions"])) * 100)
    return {"score": score, "correct": correct, "total": len(quiz["questions"])}
