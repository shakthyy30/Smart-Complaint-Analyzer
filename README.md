# Smart Complaint Analyzer

A full-stack intelligent complaint management system with rule-based NLP classification, admin dashboard, JWT authentication, and real-time analytics.

## Tech Stack

- **Frontend**: React.js 18, React Router v6, Recharts
- **Backend**: Node.js, Express.js, MVC architecture
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT-based admin authentication
- **NLP**: Custom rule-based engine (no external ML dependencies)

## Project Structure

```
Smart-Complaint-Analyzer/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── complaintController.js
│   │   └── authController.js
│   ├── middleware/
│   │   ├── auth.js               # JWT middleware
│   │   ├── validate.js           # Input validation
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Complaint.js          # Mongoose schema with indexes
│   │   └── Admin.js
│   ├── routes/
│   │   ├── complaints.js
│   │   └── auth.js
│   ├── services/
│   │   └── nlpEngine.js          # Core NLP classification engine
│   ├── .env
│   └── server.js
└── frontend/
    ├── public/index.html
    └── src/
        ├── components/
        │   ├── Badges.js         # Priority/Status/Category badges
        │   ├── Navbar.js
        │   └── UI.js             # Spinner, Toast components
        ├── context/AuthContext.js
        ├── pages/
        │   ├── ComplaintForm.js  # Submission page
        │   ├── Dashboard.js      # Admin dashboard with charts
        │   └── Login.js
        ├── services/api.js       # Axios API layer
        └── utils/constants.js
```

## Setup Instructions

### Prerequisites
- Node.js >= 16
- MongoDB running locally on port 27017 (or update `MONGO_URI` in `.env`)

### 1. Backend Setup

```bash
cd backend
npm install
# Edit .env if needed (MONGO_URI, JWT_SECRET)
npm run dev
```

Backend runs on: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

### 3. Create Admin Account (One-time)

```bash
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

Or use any REST client (Postman, Thunder Client) to POST to `/api/auth/setup`.

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/complaints` | No | Submit a complaint |
| GET | `/api/complaints` | No | Get all complaints (with filters) |
| GET | `/api/complaints/analytics` | No | Get analytics summary |
| GET | `/api/complaints/:id` | No | Get single complaint |
| PATCH | `/api/complaints/:id/status` | JWT | Update complaint status |
| POST | `/api/auth/login` | No | Admin login |
| POST | `/api/auth/setup` | No | Create first admin (one-time) |

### Query Parameters for GET /api/complaints

| Param | Values | Description |
|-------|--------|-------------|
| `category` | Technical Issues, Canteen/Food Issues, Infrastructure Issues, General Complaints | Filter by category |
| `priority` | High, Medium, Low | Filter by priority |
| `status` | Pending, In Progress, Resolved | Filter by status |
| `sort` | latest, oldest, priority | Sort order |
| `search` | string | Full-text search |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10) |

## NLP Engine

The rule-based NLP engine (`backend/services/nlpEngine.js`) performs:

1. **Category Classification** — Tokenizes complaint text and scores against keyword dictionaries for each category. Highest score wins.
2. **Priority Assignment** — Detects urgency keywords (urgent, critical, emergency → High; minor, suggestion → Low; else Medium).
3. **Sentiment Analysis** — Scores positive vs negative keyword matches.
4. **Keyword Extraction** — Extracts meaningful tokens after removing stop words.

To extend: add new categories to the `RULES` object in `nlpEngine.js`.

## Features

- ✅ Intelligent complaint classification (4 categories)
- ✅ Automatic priority assignment (High/Medium/Low)
- ✅ Sentiment analysis (Positive/Neutral/Negative)
- ✅ Keyword extraction
- ✅ Admin dashboard with filters, search, sorting
- ✅ Real-time analytics with bar and pie charts
- ✅ JWT-based admin authentication
- ✅ Status management (Pending → In Progress → Resolved)
- ✅ Pagination
- ✅ Color-coded priority/status badges
- ✅ Loading states and toast notifications
- ✅ MongoDB text indexing for search
- ✅ Input validation on both frontend and backend
