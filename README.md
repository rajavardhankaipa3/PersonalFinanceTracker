# Personal Finance Tracker

A full-stack web application that helps users manage their personal finances by tracking income, expenses, and transactions. It provides a dashboard with financial summaries, charts, category management, and transaction filters.

## Live Demo

- **Frontend:** https://personal-finance-tracker-kb5pqgmqr-raja-94f1.vercel.app/
- **Backend API:** https://personal-finance-tracker-api-96ss.onrender.com
- **GitHub Repository:** https://github.com/rajavardhankaipa3/PersonalFinanceTracker
- **Demonstration:** https://drive.google.com/file/d/1cpLz50JU5ruy6c66ztkz0YBkDv-nGEPa/view?usp=sharing

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected API routes
- User-specific transaction data

### Dashboard
- Total income summary
- Total expenses summary
- Current balance
- Total transaction count
- Expense breakdown by category
- Monthly income vs. expenses chart

### Transaction Management
- Add income and expense transactions
- View transaction history
- Edit existing transactions
- Delete transactions
- Assign categories to transactions
- Add transaction descriptions and dates

### Category Management
- View available transaction categories
- Manage transaction categories
- Organize income and expenses by category

### Transaction Filters
- Filter by transaction type
- Filter by category
- Filter by start date
- Filter by end date
- Clear applied filters

### Additional Features
- Responsive user interface
- Real-time dashboard data from backend APIs
- MongoDB database integration
- Cloud deployment

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Charts | Recharts |
| API Communication | Fetch API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

## Project Structure

```text
PersonalFinanceTracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTransaction.jsx
│   │   │   ├── TransactionHistory.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rajavardhankaipa3/PersonalFinanceTracker.git
```

```bash
cd PersonalFinanceTracker
```

### 2. Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env.local` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| CLIENT_URL | Allowed frontend origins for CORS |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

**Important:** Never commit `.env` or `.env.local` files containing secrets or credentials to GitHub.

## API Overview

The backend provides REST API endpoints for authentication, transactions, and financial summaries.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Transactions

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Get user transactions |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
| GET | `/api/transactions/summary` | Get financial summary |

### Categories

The application also provides category-related API functionality for retrieving and managing transaction categories.

**Note:** Protected endpoints require a valid JWT token.

## Dashboard and Screenshots

Add your application screenshots to the `screenshots/` folder and display them here.

Example:

```markdown
![Dashboard](screenshots/dashboard.png)
![Add Transaction](screenshots/add-transaction.png)
![Transaction History](screenshots/transaction-history.png)
```

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend communicates with the deployed backend through the configured API URL.

## Future Improvements

- Export transactions to CSV or PDF
- Budget planning and tracking
- Monthly financial reports
- Advanced analytics
- Recurring transactions

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack application using React and Node.js
- Developing REST APIs with Express.js
- Integrating MongoDB using Mongoose
- Implementing JWT-based authentication
- Managing frontend and backend communication
- Building interactive charts and dashboards
- Deploying a full-stack application using Vercel and Render
- Using Git and GitHub for version control

## Author

**Raja Vardhan Reddy Kaipa**

- GitHub: https://github.com/rajavardhankaipa3

---

If you find this project useful, feel free to explore the repository and provide feedback.
