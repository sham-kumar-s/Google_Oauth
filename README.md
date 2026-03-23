# OAuth Application

Full-stack OAuth authentication application with Google Sign-In using React frontend and Node.js backend.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Google OAuth credentials

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd oauth-backend
npm install
```

Create a `.env` file in the `oauth-backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/oauth-app

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

JWT_SECRET=your_jwt_secret_key
```

### 3. Frontend Setup

```bash
cd oauth-frontend
npm install
```

### 4. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Set authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Client Secret to backend `.env` file

### 5. Start the Application

**Backend:**

```bash
cd oauth-backend
npm start
```

Server runs on `http://localhost:5000`

**Frontend:**

```bash
cd oauth-frontend
npm run dev
```

Frontend runs on `http://localhost:5173`

## Environment Variables

### Backend (.env)

| Variable             | Description                | Example                                   |
| -------------------- | -------------------------- | ----------------------------------------- |
| PORT                 | Backend server port        | 5000                                      |
| MONGO_URI            | MongoDB connection string  | mongodb://localhost:27017/oauth-app       |
| GOOGLE_CLIENT_ID     | Google OAuth Client ID     | your_client_id.apps.googleusercontent.com |
| GOOGLE_CLIENT_SECRET | Google OAuth Client Secret | GOCSPX-xxxxx                              |
| JWT_SECRET           | Secret key for JWT tokens  | supersecretkey                            |

## Features

- Google OAuth 2.0 authentication
- JWT token-based authorization
- Protected routes
- User dashboard
- Responsive UI

## Tech Stack

**Frontend:**

- React
- Vite
- React Router

**Backend:**

- Node.js
- Express
- Passport.js
- MongoDB
- Mongoose
- JWT
