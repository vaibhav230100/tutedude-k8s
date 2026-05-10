# Full-Stack App

This is a full-stack web application with Python FastAPI backend and React frontend.

## Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- MongoDB

### Backend

1. Install dependencies: `pip install -r backend/requirements.txt`

2. Start MongoDB (e.g., `mongod`)

3. Run the server: `uvicorn backend.app:app --reload`

### Frontend

1. Install dependencies: `cd frontend && npm install`

2. Start the app: `npm start`

## APIs

- GET /env: Get environment variables
- POST /add-name: Add a name (body: {"name": "string"})
- GET /names: Get all names

## Docker (Optional)

To run with Docker:

1. Create docker-compose.yml

2. Run `docker-compose up`