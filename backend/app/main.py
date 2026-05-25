from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, assignments, quizzes, materials, notifications, ai_assistant, dashboard, topic_graph

app = FastAPI(
    title="University LMS",
    description="A college-major LMS with AI features and DAA-integrated algorithmic services.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard"])
app.include_router(assignments.router, prefix="/api/assignments", tags=["assignments"])
app.include_router(quizzes.router, prefix="/api/quizzes", tags=["quizzes"])
app.include_router(materials.router, prefix="/api/materials", tags=["materials"])
app.include_router(notifications.router, prefix="/api/notifications", tags=["notifications"])
app.include_router(ai_assistant.router, prefix="/api/ai", tags=["ai"])
app.include_router(topic_graph.router, prefix="/api/ai", tags=["ai"])

@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "University LMS backend is running."}
