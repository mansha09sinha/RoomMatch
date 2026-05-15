# Roommate & PG Finder System

A comprehensive MERN stack application designed for final-year college projects. It helps students find roommates based on compatibility (budget, lifestyle, habits) and discover PG accommodations.

## Features

- **Authentication:** JWT-based user authentication and authorization.
- **Profiles:** Manage personal details and lifestyle preferences (food, sleep, smoke).
- **Compatibility Matching:** Frontend matching algorithm that calculates compatibility percentage between a user and a listing owner.
- **Listings:** Users can post, view, and filter room/PG listings.
- **Real-Time Chat:** Built with Socket.io, allowing users to communicate seamlessly.
- **Admin Dashboard:** Admins can manage users and delete fake/inappropriate listings.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router DOM, Axios, Socket.io-client.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), Socket.io, JWT, bcrypt.

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local or Atlas URL)

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Rename `.env.example` to `.env`.
   - Update the variables as needed (e.g., `MONGO_URI`, `JWT_SECRET`).
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server runs on `http://localhost:5000` by default.*

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The app usually runs on `http://localhost:5173`.*

## Architecture Overview

- **MVC Pattern:** The backend uses Models, Controllers, and Routes.
- **State Management:** The frontend uses React Context (`AuthContext.jsx`) for global user state.
- **Real-Time Connection:** The Node server attaches Socket.io to handle message passing directly between clients in isolated "rooms".

## Viva Explanation Points

- **Authentication Flow:** User credentials are encrypted with `bcrypt` upon registration. On login, the server issues a JWT, stored in `localStorage` in the frontend, and sent as a `Bearer` token in the Authorization header for protected routes.
- **Compatibility Logic:** We use a weighted scoring algorithm. E.g., matching food habits gives 30 points, matching sleep gives 20. The total score gives a percentage indicating how well two users might get along.
- **Database Relations:** MongoDB uses references. E.g., a Listing document contains an `owner` field which references a User document's `_id`. A Message document references both a `sender` and a `receiver`.
- **Real-Time Feature:** Socket.io establishes a WebSocket connection. When user A sends a message to user B, it emits an event to the server, which broadcasts it exclusively to user B's client.

## License
MIT License
