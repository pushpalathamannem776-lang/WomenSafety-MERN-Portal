# SheSupport – Women Safety & Awareness Portal

A full-stack MERN application designed to help women access useful information about women's rights, government schemes, emergency helplines, and support organizations.

## Live Demo

🌐 **Frontend:** https://women-safety-mern-portal.vercel.app

## GitHub Repository

💻 **Source Code:** https://github.com/pushpalathamannem776-lang/WomenSafety-MERN-Portal

## Features

- **Home Page:** Introduction to the SheSupport portal and its key services.
- **Women's Rights & Awareness:** Information about women's rights and legal protection.
- **Government Schemes:** Useful information about support schemes.
- **Resources:** Browse, search, and filter resources by category.
- **Favourites:** Save useful resources for later.
- **Emergency Help:** Important emergency helpline information.
- **User Authentication:** Register and log in to the portal.
- **User Profile:** View and update profile information.
- **Report Management:** Submit and manage reports.
- **Admin Dashboard:** Admin access to manage resources and reports.

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

## Project Structure

```text
WomenSafety-MERN-Portal/
├── client/          # React + Vite frontend
│   ├── public/
│   ├── src/
│   └── package.json
│
└── server/          # Express + MongoDB backend
    ├── config/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── server.js
    └── package.json
```

## Run the Project Locally

### 1. Prerequisites

Install the following:
- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Visual Studio Code (recommended)

### 2. Clone the Repository

```bash
git clone https://github.com/pushpalathamannem776-lang/WomenSafety-MERN-Portal.git
cd WomenSafety-MERN-Portal
```

### 3. Configure and Start the Backend

Open a terminal in VS Code:

```bash
cd server
npm install
```

Create a file named `.env` inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own MongoDB connection string and a strong JWT secret. Do not upload your real `.env` file or credentials to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Configure and Start the Frontend

Open a **second terminal** in VS Code:

```bash
cd client
npm install
```

For local development, the frontend uses `http://localhost:5000` as its default backend URL.

If your backend is hosted elsewhere, create a `.env` file inside the `client` folder and set:

```env
VITE_API_URL=https://your-backend-url
```

Use the backend base URL only (do not add `/api/resources`). Restart the Vite development server after changing environment variables.

Start the frontend:

```bash
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## API Routes

The backend mounts these API route groups:

| Route | Purpose |
|---|---|
| `/api/auth` | User authentication |
| `/api/resources` | Resource information |
| `/api/profile` | User profile operations |
| `/api/reports` | Report operations |

## Deployment

- **Frontend:** Deployed on Vercel.
- **Backend:** Requires a running Node.js/Express hosting service and a configured MongoDB database.
- Set the Vercel environment variable `VITE_API_URL` to your deployed backend base URL, then redeploy the frontend.
- Configure backend environment variables (such as `MONGO_URI`, `JWT_SECRET`, and `PORT`) in your backend hosting provider. Never commit secrets to the repository.

## Purpose

SheSupport aims to make reliable women's safety, awareness, and support information easier to access through a simple web platform.

## Author

**Pushpa Latha Mannem**

---

Made with ❤️ for Women's Safety, Awareness, and Empowerment.
