from fastapi import APIRouter, Depends
from ..auth import require_role
from ..database import assignments_collection, quizzes_collection, materials_collection, notifications_collection, users_collection
from datetime import datetime
from collections import defaultdict
import heapq

router = APIRouter()

@router.get("/student")
def student_dashboard(current_user: dict = Depends(require_role(["student"]))):
    email = current_user["email"]
    assignments = list(assignments_collection.find({}))
    upcoming = [a for a in assignments if a["status"] != "Submitted"]
    upcoming_sorted = sorted(upcoming, key=lambda a: a["deadline"])
    quiz_count = quizzes_collection.count_documents({})
    performance = {
        "subject_wise": {"Algorithms": 72, "Database": 88, "OS": 65},
        "weak_subjects": ["OS", "Compiler Design"],
    }
    notifications = list(notifications_collection.find({"user_email": email}))
    return {
        "upcoming_assignments": upcoming_sorted[:3],
        "quiz_count": quiz_count,
        "pending_deadlines": len([a for a in upcoming if a["status"] == "Pending"]),
        "notifications": notifications,
        "performance": performance,
    }

@router.get("/faculty")
def faculty_dashboard(current_user: dict = Depends(require_role(["faculty"]))):
    total_assignments = assignments_collection.count_documents({"created_by": current_user["email"]})
    total_quizzes = quizzes_collection.count_documents({"created_by": current_user["email"]})
    student_progress = [
        {"student": "Student One", "score": 78},
        {"student": "Student Two", "score": 92},
        {"student": "Student Three", "score": 69},
    ]
    ranked_students = sorted(student_progress, key=lambda x: x["score"], reverse=True)
    # Sorting algorithm complexity: O(n log n)
    return {
        "total_assignments": total_assignments,
        "total_quizzes": total_quizzes,
        "ranked_students": ranked_students,
        "recent_notifications": list(notifications_collection.find({"created_by": current_user["email"]}).sort("timestamp", -1).limit(4)),
    }

@router.get("/notifications/priority")
def priority_notifications(current_user: dict = Depends(require_role(["student", "faculty"]))):
    notifications = list(notifications_collection.find({"user_email": current_user["email"]}))
    heap = []
    for note in notifications:
        heapq.heappush(heap, (-note.get("priority", 0), note))
    ordered = [heapq.heappop(heap)[1] for _ in range(len(heap))]
    return {"priority_notifications": ordered}
