from pymongo import MongoClient
from .config import MONGO_URI, MONGO_DB

client = MongoClient(MONGO_URI)
db = client[MONGO_DB]

# Collections
users_collection = db["users"]
assignments_collection = db["assignments"]
quizzes_collection = db["quizzes"]
materials_collection = db["materials"]
notifications_collection = db["notifications"]
analytics_collection = db["analytics"]

def init_sample_data():
    # Seed sample data only if collections are empty
    if users_collection.count_documents({}) == 0:
        users_collection.insert_many([
            {
                "email": "student@university.edu",
                "name": "Student One",
                "password_hash": "$2b$12$C6UzMDM.H6dfI/f/IKc2RO7vNQqZL8x3mPb.gY6tSccqCnjr1Wg3K",  # password "student123"
                "role": "student",
                "notifications": [],
                "profile": {"department": "Computer Science", "semester": 4},
            },
            {
                "email": "faculty@university.edu",
                "name": "Faculty One",
                "password_hash": "$2b$12$C6UzMDM.H6dfI/f/IKc2RO7vNQqZL8x3mPb.gY6tSccqCnjr1Wg3K",  # password "student123"
                "role": "faculty",
                "notifications": [],
                "profile": {"department": "Computer Science", "designation": "Assistant Professor"},
            },
        ])

init_sample_data()
