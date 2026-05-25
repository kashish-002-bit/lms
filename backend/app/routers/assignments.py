from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from ..auth import require_role
from ..schemas import AssignmentCreate
from ..database import assignments_collection, notifications_collection
from datetime import datetime

router = APIRouter()

@router.post("/create")
def create_assignment(payload: AssignmentCreate, current_user: dict = Depends(require_role(["faculty"]))):
    priority = int(datetime.fromisoformat(payload.deadline).timestamp())
    assignment = {
        "title": payload.title,
        "description": payload.description,
        "subject": payload.subject,
        "deadline": payload.deadline,
        "total_marks": payload.total_marks,
        "status": "Pending",
        "created_by": current_user["email"],
        "priority": priority,
        "created_at": datetime.utcnow().isoformat(),
        "submitted_by": [],
    }
    result = assignments_collection.insert_one(assignment)
    notifications_collection.insert_one({
        "title": "New Assignment Published",
        "message": f"Assignment '{payload.title}' is now available.",
        "priority": 2,
        "category": "assignment",
        "timestamp": datetime.utcnow().isoformat(),
        "user_email": "student@university.edu",
        "created_by": current_user["email"],
    })
    return {"assignment_id": str(result.inserted_id)}

@router.get("/list")
def list_assignments(current_user: dict = Depends(require_role(["student", "faculty"]))):
    assignments = list(assignments_collection.find({}))
    for assignment in assignments:
        if assignment["deadline"] < datetime.utcnow().isoformat() and assignment["status"] != "Submitted":
            assignment["status"] = "Overdue"
    return {"assignments": assignments}

@router.post("/submit/{assignment_id}")
def submit_assignment(assignment_id: str, current_user: dict = Depends(require_role(["student"]))):
    if not ObjectId.is_valid(assignment_id):
        raise HTTPException(status_code=400, detail="Invalid assignment ID")
    assignment = assignments_collection.find_one({"_id": ObjectId(assignment_id)})
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    assignments_collection.update_one({"_id": ObjectId(assignment_id)}, {"$addToSet": {"submitted_by": current_user["email"]}, "$set": {"status": "Submitted"}})
    return {"message": "Assignment submitted successfully."}
