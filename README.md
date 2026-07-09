# ConnectHub: Real-Time Communication Platform

ConnectHub is a collaborative real-time workspace integrating mesh video huddles, team channels chats, shared drives, and real-time whiteboard canvas boards.

---

## 📂 Repository Structure

The workspace is organized into separate directories:

* **[frontend/](file:///c:/vs%2520code/intership_project/real-time-communication-app/frontend)**: React 19 + Vite app styling layout, meeting room components, and route managers.
* **[backend/](file:///c:/vs%2520code/intership_project/real-time-communication-app/backend)**: Express + MongoDB Atlas API server managing auth pipelines and Socket.io WebRTC mesh signaling.

---

## 🚀 Getting Started

### 1. Backend Server Setup
Navigate to the backend folder, configure your database keys in `.env`, and start the Node process:
```bash
cd backend
npm install
npm start
```
*API server will start on Port: 5000.*

### 2. Frontend React Setup
Navigate to the frontend folder, install Vite components, and launch the hot-reload dev server:
```bash
cd frontend
npm install
npm run dev
```
*Vite web client will host on Port: 5173.*
