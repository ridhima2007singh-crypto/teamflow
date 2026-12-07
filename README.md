# TeamFlow — Project Management & Team Collaboration Platform

A full-stack capstone project built with React, Vite, Express, Node.js and MongoDB.

## Features
- Secure registration/login with hashed passwords and JWT authentication
- Two account roles: Project Admin and Team Member
- Create and manage projects; add existing TeamFlow users to a project by email
- Create tasks with descriptions, priorities and due dates
- Kanban workflow: To Do → In Progress → Completed
- Task search, project progress, overview dashboard and team directory
- Responsive desktop/mobile interface
- MongoDB persistence with Mongoose models and protected REST APIs

## Project structure
```
TeamFlow/
  client/                 React + Vite frontend
    src/App.jsx
    src/style.css
  server/                 Express + MongoDB backend
    src/models/            User, Project, Task
    src/routes/            auth, projects, tasks
    src/middleware/auth.js
    server.js
    .env.example
```

## Run locally (two terminals)

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env`, then add your MongoDB Atlas connection string and a long random JWT secret.
```bash
npm run dev
```
Backend: `http://localhost:5000`

### 2. Frontend
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## MongoDB Atlas setup
1. Create a free MongoDB Atlas cluster.
2. Create a database user and password.
3. In Network Access, allow your development IP (for a temporary student demo, `0.0.0.0/0` can be used; use a restricted rule for real deployments).
4. Copy the Node.js connection string and replace the username/password placeholders.
5. Put it in `server/.env` as `MONGO_URI=...`. Do not commit `.env` to GitHub.

## Deploy on Render
Deploy backend and frontend as two separate Render Web Services.

### Backend service
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI` (Atlas URI), `JWT_SECRET` (long random secret), `CLIENT_URL` (frontend URL), `NODE_ENV=production`
- After deploy, check `https://YOUR-BACKEND.onrender.com/` and confirm JSON says `TeamFlow API is running`.

### Frontend service (Static Site)
- Root Directory: `client`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api`
- Redeploy after setting the environment variable.

The backend currently enables CORS for browser origins. For a production deployment, you can restrict CORS to your frontend domain in `server/server.js`.

## API overview
- `POST /api/auth/register` and `POST /api/auth/login`
- `GET/POST /api/projects`; `POST /api/projects/:id/members`; `PATCH/DELETE /api/projects/:id`
- `GET/POST /api/tasks`; `PATCH/DELETE /api/tasks/:id`
- Protected endpoints require `Authorization: Bearer <token>`.

## Important notes
- Register one Project Admin account first, then register Team Member accounts.
- A team member must already have a TeamFlow account before an admin can add them to a project by email.
- This is a student demonstration project. Use mock/sample project data; do not put real confidential information in it.
