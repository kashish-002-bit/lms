from fastapi import APIRouter, Depends, HTTPException
from ..auth import require_role
from ..schemas import MaterialCreate
from ..database import materials_collection
from datetime import datetime

router = APIRouter()

@router.post("/upload")
def upload_material(payload: MaterialCreate, current_user: dict = Depends(require_role(["faculty"]))):
    material = {
        "title": payload.title,
        "subject": payload.subject,
        "description": payload.description,
        "url": payload.url or "https://example.com/sample.pdf",
        "uploaded_by": current_user["email"],
        "uploaded_at": datetime.utcnow().isoformat(),
    }
    result = materials_collection.insert_one(material)
    return {"material_id": str(result.inserted_id)}

@router.get("/search")
def search_materials(query: str = "", subject: str = "", current_user: dict = Depends(require_role(["student", "faculty"]))):
    filter_query = {}
    if query:
        filter_query["$or"] = [{"title": {"$regex": query, "$options": "i"}}, {"description": {"$regex": query, "$options": "i"}}]
    if subject:
        filter_query["subject"] = subject
    materials = list(materials_collection.find(filter_query))
    return {"materials": materials}

@router.get("/list")
def list_materials(current_user: dict = Depends(require_role(["student", "faculty"]))):
    return {"materials": list(materials_collection.find({}))}
