# Library & Book Rental Management System (MERN Stack)

A full-stack Library & Book Rental Management System built using MongoDB, Express.js, React.js, and Node.js.

## Features
- **User Authentication:** Secure user registration and login using `bcryptjs` password hashing and JWT (`jsonwebtoken`) authentication.
- **Book Catalog & Seeding:** Includes a seed script (`seed.js`) with 20 demo books across multiple categories (`Fiction`, `Non-Fiction`, `Academic`, `Comics`) and formats (`Hardcover`, `Paperback`, `E-Book`).
- **Cover Image Upload (GridFS):** Supports uploading and serving book cover images stored directly in MongoDB using `multer` and `GridFSBucket`.
- **Search, Combined Filters & Pagination:** Search by title, author, or description combined with category, format, availability filters, and server-side pagination (`page` & `limit`).
- **Rental Cart & Checkout:** Persistent cart for logged-in users (and `localStorage` support for guests), flat rental fee calculation, automatic stock deduction, 14-day due date tracking, and rental confirmation emails via `nodemailer`.

## Tech Stack
- **Frontend:** React.js (Vite), Axios
- **Backend:** Node.js, Express.js, Mongoose, Multer, GridFS, Nodemailer, JWT, bcryptjs
- **Database:** MongoDB

## Setup & Installation Instructions

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd library-rental-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend` folder based on `.env.example`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```
Seed the database with 20 demo books:
```bash
node seed.js
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal in the root project folder:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
