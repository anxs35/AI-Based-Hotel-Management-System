# AI Based Hotel Management System - LuxeStay

A premium MERN stack Hotel Management System featuring AI-based room recommendations, mood-based selection, and eco-friendly stay tracking.

## 🌟 Unique Features
- **AI Recommendation Engine**: Weighted algorithm suggesting rooms based on mood, budget, and preferences.
- **Mood-Based Selection**: Filter rooms by "Relax", "Business", "Romantic", etc.
- **Eco-Friendly Tracker**: View estimated water and electricity usage for each room.
- **Luxury Glassmorphism UI**: High-end aesthetic with smooth animations.

## 🛠 Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js, MongoDB
- **Auth**: JWT Authentication

## 🚀 Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running (or Atlas URI)

### 1. Backend Setup
```bash
cd server
npm install
# Create .env file with PORT=5000 and MONGO_URI
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

### 3. Access the App
Open [http://localhost:5173](http://localhost:5173) to view the application.

## 📂 Folder Structure
- `client/`: React Frontend
- `server/`: Node.js Backend API
    - `models/`: Mongoose Schemas (User, Room, Booking)
    - `controllers/`: Logic for Auth, Rooms, Bookings
    - `routes/`: API Enpoints
