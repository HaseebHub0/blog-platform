# Blog Platform

A full-stack blog platform built with React, Node.js, Express, and MongoDB.

## Tech Stack

- **Frontend**: React + TailwindCSS + Axios + React Router
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose ORM)
- **Auth**: JWT (JSON Web Tokens)

## Project Structure

```
Blog-platform/
├── client/          # React frontend application
├── server/          # Express backend API
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string_here
   JWT_SECRET=your_jwt_secret_key_here
   ```

3. Replace `your_mongodb_atlas_connection_string_here` with your MongoDB Atlas connection string.

4. Start the server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string from the "Connect" button
4. Replace `<password>` with your database password
5. Add your connection string to the `.env` file

## Testing the API

Once both servers are running:

- Backend API: `http://localhost:5000/` - Returns "Hello World! API is working 🚀"
- Health Check: `http://localhost:5000/api/health` - Returns server status

The React app will automatically test the connection when it loads.

## Phase 1 Complete ✅

- ✅ Folder structure created (`/client` and `/server`)
- ✅ Both projects initialized with npm
- ✅ All dependencies installed
- ✅ Express server with MongoDB connection setup
- ✅ Hello World API endpoint created
- ✅ React app with TailwindCSS configured
- ✅ Basic frontend-backend connection test

