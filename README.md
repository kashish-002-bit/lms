# University LMS Full-Stack Project

A modern University Learning Management System built with:
- Frontend: React, React Router, Tailwind CSS, Axios
- Backend: FastAPI, JWT authentication, MongoDB
- AI-powered assistant, DAA-driven analytics, and role-based dashboards

## Project Structure

- `frontend/` - React app for student and faculty UI
- `backend/` - FastAPI app for REST APIs and business logic

## Features

- Student & faculty authentication
- Role-based protected routes
- Assignment and quiz management
- Study material search and download
- AI chat assistant
- Priority notifications
- DAA integration: sorting, greedy assignment prioritization, search, priority queue
- Analytics and responsive UI

## Setup Instructions

### Backend

1. Open a terminal in `backend/`
2. Create a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
4. Start the backend server:
   ```powershell
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```
5. Make sure MongoDB is running locally on `mongodb://localhost:27017`.

### Frontend

1. Open a terminal in `frontend/`
2. Install packages:
   ```powershell
   npm install
   ```
3. Start the frontend dev server:
   ```powershell
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## API Routes

- `POST /api/auth/signup` - create account
- `POST /api/auth/login` - login and receive JWT
- `GET /api/dashboard/student` - student dashboard data
- `GET /api/dashboard/faculty` - faculty dashboard data
- `POST /api/assignments/create` - create assignment (faculty)
- `GET /api/assignments/list` - list assignments
- `POST /api/assignments/submit/{id}` - submit assignment (student)
- `POST /api/quizzes/create` - create quiz (faculty)
- `GET /api/quizzes/list` - list quizzes
- `POST /api/quizzes/submit/{id}` - submit quiz answers
- `GET /api/materials/list` - list study materials
- `GET /api/materials/search` - search materials
- `GET /api/notifications/list` - list user notifications
- `POST /api/ai/chat` - AI chat assistant
- `GET /api/ai/insights` - AI-generated study insights
- `POST /api/ai/recommend` - graph-based topic recommendation using BFS/DFS

## Backend Tests

Run tests from the `backend/` folder:
```powershell
pytest
```

## Postman Collection

A ready-to-import collection is available at `postman_collection.json`.

## DAA Concepts Included

- Greedy algorithm: prioritize assignments by nearest deadline
- Sorting algorithms: student ranking and urgency sorting (O(n log n))
- Searching algorithms: material search using MongoDB regex
- Priority queue / heap: notification prioritization
- Complexity analysis comments are included in backend code

## Future Scope

- Attendance tracking
- Video lectures and livestream integration
- Email notifications
- Mobile app version
- AI timetable generator
