
import { useState } from "react";
import { createCategory } from "../services/api";

function CategoryManager({ onCategoryAdded }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("expense");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const data = await createCategory({
        name,
        type,
      });

      if (data.success) {
        setMessage("Category created successfully!");
        setName("");

        if (onCategoryAdded) {
          onCategoryAdded();
        }
      } else {
        setMessage(data.message || "Failed to create category.");
      }
    } catch {
      setMessage("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 rounded-xl border p-5">
      <h2 className="text-xl font-bold text-gray-800">
        Create Category
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input
          type="text"
          placeholder="Category name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3 rounded-lg"
        >
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>

      {message && (
        <p className="mt-3 text-sm text-gray-700">
          {message}
        </p>
      )}
    </div>
  );
}

export default CategoryManager;
