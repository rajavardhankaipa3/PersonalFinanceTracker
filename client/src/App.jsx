
import { useState } from "react";

import {
  registerUser,
  loginUser,
  getTransactionSummary,
} from "./services/api";

import AddTransaction from "./components/AddTransaction";
import CategoryManager from "./components/CategoryManager";
import TransactionHistory from "./components/TransactionHistory";
import FinanceCharts from "./components/FinanceCharts";

function App() {
  const [page, setPage] = useState("home");

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Application states
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Dashboard summary state
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    totalTransactions: 0,
  });

  // Chart refresh state
  const [chartRefreshKey, setChartRefreshKey] = useState(0);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Register user
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await registerUser({
        name,
        email,
        password,
      });

      if (data.success) {
        setName("");
        setEmail("");
        setPassword("");

        setMessage("Registration successful! Please login.");
        setPage("login");
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch {
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  // Load dashboard summary
  const loadDashboard = async () => {
    try {
      const data = await getTransactionSummary();

      console.log("Dashboard API Response:", data);

      if (data.success) {
        setSummary({
          totalIncome: data.totalIncome || 0,
          totalExpenses: data.totalExpenses || 0,
          balance: data.balance || 0,
          totalTransactions: data.totalTransactions || 0,
        });

        // Refresh charts whenever dashboard data changes
        setChartRefreshKey((previous) => previous + 1);
      } else {
        setMessage(data.message || "Unable to load dashboard data");
      }
    } catch {
      setMessage("Unable to load financial summary");
    }
  };

  // Login user
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await loginUser({
        email,
        password,
      });

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setLoggedInUser(data.user);

        setEmail("");
        setPassword("");
        setMessage("");

        setSummary({
          totalIncome: 0,
          totalExpenses: 0,
          balance: 0,
          totalTransactions: 0,
        });

        setPage("dashboard");
        await loadDashboard();
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch {
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setLoggedInUser(null);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("");

    setSummary({
      totalIncome: 0,
      totalExpenses: 0,
      balance: 0,
      totalTransactions: 0,
    });

    setPage("home");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      {/* Home Page */}
      {page === "home" && (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center w-full max-w-md">

          <h1 className="text-3xl font-bold text-emerald-600">
            Personal Finance Tracker
          </h1>

          <p className="mt-4 text-gray-600">
            Track your income, expenses and budget.
          </p>

          <button
            onClick={() => {
              setMessage("");
              setPage("register");
            }}
            className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg"
          >
            Get Started
          </button>

          <p className="mt-5 text-gray-600">
            Already have an account?{" "}
            <button
              onClick={() => {
                setMessage("");
                setPage("login");
              }}
              className="text-emerald-600 font-semibold"
            >
              Login
            </button>
          </p>

        </div>
      )}

      {/* Register Page */}
      {page === "register" && (
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">

          <h1 className="text-3xl font-bold text-emerald-600 text-center">
            Create Account
          </h1>

          <form
            onSubmit={handleRegister}
            className="mt-6 space-y-4"
          >

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full border rounded-lg p-3"
            />

            {message && (
              <p className="text-center text-sm text-red-600">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3 rounded-lg"
            >
              {loading ? "Registering..." : "Register"}
            </button>

          </form>

          <p className="mt-5 text-center text-gray-600">
            Already have an account?{" "}
            <button
              onClick={() => {
                setMessage("");
                setPage("login");
              }}
              className="text-emerald-600 font-semibold"
            >
              Login
            </button>
          </p>

          <button
            onClick={() => {
              setMessage("");
              setPage("home");
            }}
            className="mt-4 text-gray-500 w-full"
          >
            Back to Home
          </button>

        </div>
      )}

      {/* Login Page */}
      {page === "login" && (
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">

          <h1 className="text-3xl font-bold text-emerald-600 text-center">
            Welcome Back
          </h1>

          <p className="text-center text-gray-600 mt-2">
            Login to your account
          </p>

          <form
            onSubmit={handleLogin}
            className="mt-6 space-y-4"
          >

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full border rounded-lg p-3"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full border rounded-lg p-3"
            />

            {message && (
              <p className="text-center text-sm text-red-600">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3 rounded-lg"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="mt-5 text-center text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => {
                setMessage("");
                setPage("register");
              }}
              className="text-emerald-600 font-semibold"
            >
              Register
            </button>
          </p>

          <button
            onClick={() => {
              setMessage("");
              setPage("home");
            }}
            className="mt-4 text-gray-500 w-full"
          >
            Back to Home
          </button>

        </div>
      )}

      {/* Dashboard Page */}
      {page === "dashboard" && (
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-5xl">

          <h1 className="text-3xl font-bold text-emerald-600">
            Dashboard
          </h1>

          <p className="mt-4 text-gray-600">
            Welcome, {loggedInUser?.name || "User"}!
          </p>

          <p className="mt-2 text-gray-500">
            Your Personal Finance Tracker account is ready.
          </p>

          {message && (
            <p className="mt-4 text-sm text-red-600">
              {message}
            </p>
          )}

          {/* Summary Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="bg-emerald-50 p-5 rounded-lg">
              <h2 className="font-semibold text-emerald-700">
                Total Income
              </h2>

              <p className="text-2xl font-bold text-emerald-700 mt-3">
                ₹{Number(summary.totalIncome || 0).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="bg-red-50 p-5 rounded-lg">
              <h2 className="font-semibold text-red-700">
                Total Expenses
              </h2>

              <p className="text-2xl font-bold text-red-700 mt-3">
                ₹{Number(summary.totalExpenses || 0).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="bg-blue-50 p-5 rounded-lg">
              <h2 className="font-semibold text-blue-700">
                Current Balance
              </h2>

              <p className="text-2xl font-bold text-blue-700 mt-3">
                ₹{Number(summary.balance || 0).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="bg-purple-50 p-5 rounded-lg">
              <h2 className="font-semibold text-purple-700">
                Total Transactions
              </h2>

              <p className="text-2xl font-bold text-purple-700 mt-3">
                {summary.totalTransactions || 0}
              </p>
            </div>

          </div>

          {/* Financial Charts */}
          <FinanceCharts refreshKey={chartRefreshKey} />

          {/* Add Transaction Form */}
          <div className="mt-8">
            <AddTransaction onTransactionAdded={loadDashboard} />
          </div>

          <CategoryManager />

          <TransactionHistory onTransactionChanged={loadDashboard} />

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
          >
            Logout
          </button>

        </div>
      )}

    </div>
  );
}

export default App;
