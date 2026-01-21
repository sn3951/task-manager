# Task Manager – Full Stack Application

A full-stack task management application built using **Next.js (App Router)**, **TypeScript**, **Express**, and **Prisma**.  
The project focuses on secure authentication, clean architecture, and a modern, responsive user experience.

---

## Live Demo

- **Frontend (Vercel):** [https://task-manager-puce-alpha.vercel.app](https://task-manager-puce-alpha.vercel.app/) 
- **Backend API:**[ https://task-manager-backend.onrender.com](https://task-manager-backend.onrender.com
)
---

## Features

### Authentication
- User registration and login
- JWT-based authentication
  - Short-lived access token
  - Long-lived refresh token
- Secure password hashing using bcrypt
- Logout and refresh token invalidation

### Task Management
- Create, read, update, and delete tasks
- Tasks are associated with the authenticated user
- Toggle task status (pending / done)
- Search tasks by title
- Filter tasks by status
- Pagination support on backend

### Frontend Experience
- Built with Next.js App Router and TypeScript
- Fully responsive design (desktop and mobile)
- Dark mode with persistence
- Debounced search for smooth UX
- Loading skeletons during data fetch
- Highlighted search matches
- Toast notifications for user actions

---

## Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite (easily replaceable with PostgreSQL)
- JWT Authentication

---

## Project Structure

```txt
task-manager/
├── frontend/   # Next.js frontend
├── backend/    # Express + Prisma backend
└── README.md

## Environment Variables

## Frontend

```env

## Backend

NEXT_PUBLIC_API_URL=your_backend_api_url
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

## Running Locally

## Backend

cd backend
npm install
npx prisma migrate dev
npm run dev

## Frontend

cd frontend
npm install
npm run dev
