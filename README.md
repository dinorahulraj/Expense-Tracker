
# Expense Tracker (Django REST + React/Vite)

A minimal, working scaffold that tracks expenses with filtering and summaries. Backend is Django + DRF; frontend is React (Vite).

## Prerequisites
- Python 3.10+
- Node.js 18+ and npm

## Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`.

## Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

The app will open on `http://localhost:5173`. It expects the backend at `http://localhost:8000/api/`.
You can override with an `.env` file in `frontend/`:
```
VITE_API_URL=http://localhost:8000/api/
```

## API Endpoints
- `GET /api/expenses/` — list expenses (query params: `category`, `start`, `end`)
- `POST /api/expenses/` — create expense
- `DELETE /api/expenses/:id/` — delete expense
- `GET /api/expenses/summary/` — totals and per-category sums (respects filters)

## Notes
- CORS is enabled for all origins in development.
- SQLite is used by default.
- This is a learning scaffold; add auth, pagination controls, tests, and production configs as needed.
