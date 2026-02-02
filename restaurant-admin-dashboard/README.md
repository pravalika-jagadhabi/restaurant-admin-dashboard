
# Restaurant Admin Dashboard

Full-stack MERN application built for the **Eatoes Intern Technical Assessment**.

## Features
- Menu CRUD operations
- Search with debouncing
- Order management with status updates
- Optimistic UI for availability toggle
- MongoDB text search and indexing

## Tech Stack
- Frontend: React 18 (Vite)
- Backend: Node.js, Express
- Database: MongoDB Atlas

## Setup Instructions

### Backend
```bash
cd server
npm install
cp .env.example .env
npm run start
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Environment Variables
### Backend
- MONGODB_URI
- PORT

### Frontend
- VITE_API_URL=http://localhost:5000

## API Endpoints
- GET /api/menu
- GET /api/menu/search?q=
- POST /api/menu
- PATCH /api/menu/:id/availability
- GET /api/orders
- PATCH /api/orders/:id/status

## Deployment
- Backend: Render
- Frontend: Vercel / Netlify

## Author
J. Pravalika
