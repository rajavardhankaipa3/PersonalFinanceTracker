
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { getTransactions } from "../services/api";

const COLORS = [
  "#10b981",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
];

function FinanceCharts({ refreshKey }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getTransactions();

        if (data.success) {
          setTransactions(data.transactions || []);
        } else {
          setError(data.message || "Unable to load chart data.");
        }
      } catch {
        setError("Unable to load chart data.");
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [refreshKey]);

  const expensesByCategory = transactions
    .filter((item) => item.type === "expense")
    .reduce((result, item) => {
      const categoryName = item.category?.name || "Other";

      const existing = result.find(
        (entry) => entry.name === categoryName
      );

      if (existing) {
        existing.value += Number(item.amount);
      } else {
        result.push({
          name: categoryName,
          value: Number(item.amount),
        });
      }

      return result;
    }, []);

  const monthlyData = transactions.reduce((result, item) => {
    const date = new Date(item.date);

    if (Number.isNaN(date.getTime())) return result;

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    let month = result.find((entry) => entry.monthKey === monthKey);

    if (!month) {
      month = {
        monthKey,
        month: date.toLocaleDateString("en-IN", {
          month: "short",
          year: "numeric",
        }),
        income: 0,
        expenses: 0,
      };

      result.push(month);
    }

    if (item.type === "income") {
      month.income += Number(item.amount);
    } else {
      month.expenses += Number(item.amount);
    }

    return result;
  }, []);

  monthlyData.sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey)
  );

  const formatCurrency = (value) =>
    `₹${Number(value).toLocaleString("en-IN")}`;

  if (loading) {
    return (
      <p className="mt-6 text-gray-500">
        Loading financial charts...
      </p>
    );
  }

  if (error) {
    return (
      <p className="mt-6 text-red-600">
        {error}
      </p>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* Expense Pie Chart */}
      <div className="bg-white border rounded-xl p-5 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          Expenses by Category
        </h2>

        {expensesByCategory.length === 0 ? (
          <p className="mt-8 text-center text-gray-500">
            No expense data available yet.
          </p>
        ) : (
          <div className="mt-4 w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {expensesByCategory.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Monthly Bar Chart */}
      <div className="bg-white border rounded-xl p-5 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          Monthly Income vs Expenses
        </h2>

        {monthlyData.length === 0 ? (
          <p className="mt-8 text-center text-gray-500">
            No monthly data available yet.
          </p>
        ) : (
          <div className="mt-4 w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Legend />

                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#10b981"
                />

                <Bar
                  dataKey="expenses"
                  name="Expenses"
                  fill="#ef4444"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

    </div>
  );
}

export default FinanceCharts;
