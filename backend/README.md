# THE DAILY — Full-Stack Backend (Express + MongoDB + JWT + Cloudinary + Nodemailer)

## Local Setup
1. `cd backend && npm install`
2. Copy `.env.example` to `.env` and fill in your MongoDB Atlas, JWT, Cloudinary, and SMTP values.
3. Run `npm run dev` (starts on `http://localhost:5000`).

## API Testing (Postman)
Import `backend/postman_collection.json` into Postman, run **Register User** → **Login User** (saves `token` automatically), then test **Create Article** and **Upload Media**.

## Production Deployment
- **Database**: Create an M0 cluster on **MongoDB Atlas** and set `MONGO_URI`.
- **Backend**: Deploy `/backend` on **Render** or **Railway** (Docker or Node 20 runtime). Add all env vars from `.env.example`.
- **Frontend**: Deploy the root Vite app on **Vercel** (`vercel.json` is already configured for React Router). Set `VITE_API_URL` to your Render/Railway backend URL.
