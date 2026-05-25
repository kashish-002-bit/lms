from fastapi import APIRouter, Depends
from ..auth import require_role
from ..database import notifications_collection
from datetime import datetime

router = APIRouter()

@router.get("/list")
def list_notifications(current_user: dict = Depends(require_role(["student", "faculty"]))):
    notifications = list(notifications_collection.find({"user_email": current_user["email"]}).sort("timestamp", -1))
    return {"notifications": notifications}

@router.post("/send")
def send_notification(title: str, message: str, priority: int = 1, category: str = "general", target_email: str = "student@university.edu", current_user: dict = Depends(require_role(["faculty"]))):
    item = {
        "title": title,
        "message": message,
        "priority": priority,
        "category": category,
        "timestamp": datetime.utcnow().isoformat(),
        "user_email": target_email,
        "created_by": current_user["email"],
    }
    notifications_collection.insert_one(item)
    return {"status": "notification_sent", "notification": item}
