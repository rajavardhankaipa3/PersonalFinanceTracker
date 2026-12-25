# Personal Finance Tracker

A full-stack web application to manage personal income and expenses, organize transactions, and monitor financial summaries through a dashboard.

## Live Demo

[Open Personal Finance Tracker](https://personal-finance-tracker-1i84wymd8-raja-94f1.vercel.app/)

## Features

- User registration and login
- Secure authentication using JWT
- Dashboard with income, expenses, and balance summaries
- Add, edit, and delete transactions
- Transaction history
- Custom category management
- User-specific transaction data
- MongoDB database integration
- Responsive user interface

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Project Structure

```text
PersonalFinanceTracker/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/rajavardhankaipa3/PersonalFinanceTracker.git
cd PersonalFinanceTracker
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd PersonalFinanceTracker/client
npm install
```

Create a `.env.local` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## Future Improvements

- Monthly and yearly expense reports
- Charts and financial analytics
- Budget planning
- Export transactions to CSV or PDF

## Author

**Raja Vardhan Reddy Kaipa**

GitHub: [rajavardhankaipa3](https://github.com/rajavardhankaipa3)

---

This project was developed as a full-stack web development project.