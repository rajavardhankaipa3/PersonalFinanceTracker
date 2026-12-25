
import { useEffect, useState } from "react";
import {
  getTransactions,
  getCategories,
  deleteTransaction,
  updateTransaction,
} from "../services/api";

function TransactionHistory({ onTransactionChanged }) {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: "",
    description: "",
  });

  const loadTransactions = async () => {
    try {
      const data = await getTransactions();

      if (data.success) {
        setTransactions(data.transactions || []);
      } else {
        setMessage(data.message || "Unable to load transactions.");
      }
    } catch {
      setMessage("Unable to connect to the server.");
    }
  };

  const loadCategories = async () => {
    try {
      const data = await getCategories();

      if (data.success) {
        setCategories(data.categories || []);
      }
    } catch {
      setMessage("Unable to load categories.");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([loadTransactions(), loadCategories()]);
      setLoading(false);
    };

    loadData();
  }, []);

  const startEdit = (item) => {
    setEditingId(item._id);

    setForm({
      title: item.title || "",
      amount: item.amount || "",
      type: item.type || "expense",
      category: item.category?._id || item.category || "",
      date: item.date
        ? new Date(item.date).toISOString().split("T")[0]
        : "",
      description: item.description || "",
    });

    setMessage("");
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "type" ? { category: "" } : {}),
    }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const data = await updateTransaction(editingId, {
        ...form,
        amount: Number(form.amount),
      });

      if (data.success) {
        setMessage("Transaction updated successfully!");
        setEditingId(null);
        await loadTransactions();

        if (onTransactionChanged) {
          onTransactionChanged();
        }
      } else {
        setMessage(data.message || "Failed to update transaction.");
      }
    } catch {
      setMessage("Unable to update transaction.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      const data = await deleteTransaction(id);

      if (data.success) {
        setTransactions((previous) =>
          previous.filter((item) => item._id !== id)
        );

        setMessage("Transaction deleted successfully!");

        if (onTransactionChanged) {
          onTransactionChanged();
        }
      } else {
        setMessage(data.message || "Failed to delete transaction.");
      }
    } catch {
      setMessage("Unable to delete transaction.");
    }
  };

  if (loading) {
    return <p className="mt-6">Loading transactions...</p>;
  }

  const filteredCategories = categories.filter(
    (item) => item.type === form.type
  );

  return (
    <div className="mt-8 rounded-xl border p-5">
      <h2 className="text-xl font-bold text-gray-800">
        Transaction History
      </h2>

      {message && (
        <p className="mt-3 text-sm text-gray-700">
          {message}
        </p>
      )}

      {editingId && (
        <form
          onSubmit={handleUpdate}
          className="mt-5 space-y-3 rounded-lg bg-gray-50 p-4"
        >
          <h3 className="text-lg font-semibold">Edit Transaction</h3>

          <input
            name="title"
            value={form.title}
            onChange={handleFormChange}
            placeholder="Transaction title"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={handleFormChange}
            placeholder="Amount"
            required
            className="w-full rounded-lg border p-3"
          />

          <select
            name="type"
            value={form.type}
            onChange={handleFormChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <select
            name="category"
            value={form.category}
            onChange={handleFormChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Select Category</option>
            {filteredCategories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>

          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleFormChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleFormChange}
            placeholder="Description"
            className="w-full rounded-lg border p-3"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {transactions.length === 0 ? (
        <p className="mt-4 text-gray-500">
          No transactions found.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-3">Title</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Type</th>
                <th className="p-3">Category</th>
                <th className="p-3">Date</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="p-3">{item.title}</td>
                  <td className="p-3">₹{item.amount}</td>
                  <td className="p-3 capitalize">{item.type}</td>
                  <td className="p-3">
                    {item.category?.name || "Category"}
                  </td>
                  <td className="p-3">
                    {new Date(item.date).toLocaleDateString("en-IN")}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(item)}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionHistory;
