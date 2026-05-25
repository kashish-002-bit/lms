from datetime import timedelta

MONGO_URI = "mongodb://localhost:27017"
MONGO_DB = "lms_db"
JWT_SECRET_KEY = "SUPER_SECRET_KEY_CHANGE_ME"
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# Roles used across the backend and frontend
ROLES = ["student", "faculty"]

# Basic AI recommendation settings for weak-topic detection
WEAK_TOPIC_THRESHOLD = 60
