import React, { useState, useEffect } from "react";

// Define categories for consistency
const CATEGORIES = [
  "All",
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Other",
];
const SPENDING_THRESHOLD = 1000; // Bonus: Set a spending threshold

function App() {
  // State for managing expenses (array of objects)
  const [expenses, setExpenses] = useState(() => {
    // Bonus: Load expenses from localStorage on initial render
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // States for the new expense form inputs
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[1]); // Default to 'Food' or first non-'All' category

  // State for filtering expenses
  const [filterCategory, setFilterCategory] = useState(CATEGORIES[0]); // Default to 'All'

  // State for error messages
  const [error, setError] = useState("");

  // Calculate total spending
  const totalSpending = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  // Bonus: Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Function to handle adding a new expense
  const addExpense = (e) => {
    e.preventDefault(); // Prevent default form submission behavior (page reload)

    setError(""); // Clear any previous errors

    // Bonus: Input validation
    const parsedAmount = parseFloat(amount);
    if (!name.trim()) {
      setError("Expense name cannot be empty.");
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Amount must be a positive number.");
      return;
    }

    const newExpense = {
      id: Date.now(), // Unique ID for each expense
      name: name.trim(),
      amount: parsedAmount,
      category,
    };

    setExpenses([...expenses, newExpense]); // Add new expense to the list
    // Reset form fields
    setName("");
    setAmount("");
    setCategory(CATEGORIES[1]); // Reset to default category
  };

  // Bonus: Function to delete an individual expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  // Filtered expenses based on selected category
  const filteredExpenses = expenses.filter((expense) =>
    filterCategory === CATEGORIES[0]
      ? true
      : expense.category === filterCategory
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 hover:scale-[1.01]">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 tracking-wide">
          Expense Tracker
        </h1>

        {/* Add Expense Form */}
        <form
          onSubmit={addExpense}
          className="mb-8 p-6 bg-gray-50 rounded-lg shadow-inner"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Add New Expense
          </h2>
          {error && (
            <p className="text-red-600 text-center text-sm mb-4 p-2 bg-red-100 border border-red-300 rounded">
              {error}
            </p>
          )}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-md font-semibold text-gray-700 mb-2"
            >
              Expense Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Groceries, Bus Fare"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="amount"
              className="block text-md font-semibold text-gray-700 mb-2"
            >
              Amount (₦)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 500.00"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              min="0.01" // HTML5 validation for positive number
              step="0.01"
              required
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="category"
              className="block text-md font-semibold text-gray-700 mb-2"
            >
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
              required
            >
              {CATEGORIES.slice(1).map(
                (
                  cat // Exclude 'All' from add form options
                ) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                )
              )}
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-md shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Add Expense
          </button>
        </form>

        {/* Total Spending and Warning */}
        <div className="mb-8 p-4 bg-purple-50 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Total Spending:{" "}
            <span className="text-purple-700">₦{totalSpending.toFixed(2)}</span>
          </h2>
          {totalSpending > SPENDING_THRESHOLD && ( // Bonus: Spending warning
            <p className="text-red-600 font-semibold text-lg animate-pulse">
              Warning: Total spending exceeds ₦{SPENDING_THRESHOLD}!
            </p>
          )}
        </div>

        {/* Filter by Category */}
        <div className="mb-6">
          <label
            htmlFor="filterCategory"
            className="block text-md font-semibold text-gray-700 mb-2"
          >
            Filter by Category
          </label>
          <select
            id="filterCategory"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Expenses List */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {filterCategory === "All"
            ? "All Expenses"
            : `${filterCategory} Expenses`}
        </h2>
        {filteredExpenses.length === 0 ? (
          <p className="text-gray-600 text-center text-lg py-4">
            No expenses to display.
          </p>
        ) : (
          <ul className="space-y-4">
            {filteredExpenses.map((expense) => (
              <li
                key={expense.id}
                className="flex justify-between items-center bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {expense.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    Category:{" "}
                    <span className="font-medium text-indigo-700">
                      {expense.category}
                    </span>
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-green-700">
                    ₦{expense.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => deleteExpense(expense.id)} // Bonus: Delete button
                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transform hover:scale-110 transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                    aria-label={`Delete ${expense.name}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
