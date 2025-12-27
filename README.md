# NEWS-HEADLINES

A simple website for users to see the news headlines of that day.

## News Aggregator (React + Node + PostgreSQL)

### Setup

#### Backend
1. cd backend
2. Copy .env.example to .env and fill values
3. npm install
4. npm run dev

**Environment (backend)**
- PORT=4000
- DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
- JWT_SECRET, JWT_EXPIRES_IN
- NEWS_API_KEY (from NewsAPI.org)

#### Frontend
1. cd frontend
2. Copy .env.example to .env and set VITE_API_URL (default http://localhost:4000)
3. npm install
4. npm run dev

### API Summary
- POST /auth/signup { email, password }
- POST /auth/login { email, password } -> { token }
- GET /news?date=YYYY-MM-DD (auth)
- GET /admin/users (admin)
- POST /admin/users/:id/approve (admin)
- POST /admin/users/:id/block (admin)
- POST /admin/fetch { date } (admin)

### Daily Fetch
- A cron job fetches top headlines daily at 06:00 server time.

### Notes
- Users are created with status=pending; an admin must approve to allow login.
