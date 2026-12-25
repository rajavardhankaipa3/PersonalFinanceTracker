import { useEffect, useState } from "react";
import { createTransaction, getCategories } from "../services/api";

function AddTransaction({ onTransactionAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
});
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategoriesLoading(true);

        const data = await getCategories();

        console.log("Categories API Response:", data);

        if (data.success) {
          setCategories(data.categories || []);
        } else {
          setMessage(data.message || "Unable to load categories.");
        }
      } catch (error) {
        console.error("Category loading error:", error);
        setMessage("Unable to connect while loading categories.");
      } finally {
        setCategoriesLoading(false);
      }
    };

    loadCategories();
  }, []);

  const filteredCategories = categories.filter(
    (item) => item.type === type
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!category) {
      setMessage("Please select a category.");
      return;
    }

    setLoading(true);

    try {
      const data = await createTransaction({
        title,
        amount: Number(amount),
        type,
        category,
        date,
        description,
      });

      if (data.success) {
        setMessage("Transaction added successfully!");
        setTitle("");
        setAmount("");
        setCategory("");
        setDescription("");

        if (onTransactionAdded) {
          onTransactionAdded();
        }
      } else {
        setMessage(data.message || "Failed to add transaction.");
      }
    } catch {
      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-xl border p-5">
      <h2 className="text-xl font-bold text-gray-800">
        Add Transaction
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          placeholder="Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <select
          value={type}
          onChange={(event) => {
            setType(event.target.value);
            setCategory("");
          }}
          className="w-full border rounded-lg p-3"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
          disabled={categoriesLoading}
          className="w-full border rounded-lg p-3"
        >
          <option value="">
            {categoriesLoading
              ? "Loading categories..."
              : filteredCategories.length === 0
                ? "No categories available"
                : "Select Category"}
          </option>

          {filteredCategories.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>

        <p className="text-sm text-gray-500">
          Total categories received: {categories.length}
        </p>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="w-full border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={loading || categoriesLoading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3 rounded-lg"
        >
          {loading ? "Adding..." : "Add Transaction"}
        </button>
      </form>

      {message && (
        <p className="mt-3 text-sm text-red-600">
          {message}
        </p>
      )}
    </div>
  );
}

export default AddTransaction;
