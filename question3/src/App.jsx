import React, { useState } from "react";

function App() {
  const [height, setHeight] = useState(""); // State for height input
  const [weight, setWeight] = useState(""); // State for weight input
  const [bmi, setBmi] = useState(null); // State for calculated BMI
  const [status, setStatus] = useState(""); // State for BMI status
  const [error, setError] = useState(""); // State for input error messages

  // Function to handle BMI calculation
  const calculateBmi = () => {
    // Clear previous results and errors on new calculation attempt
    setBmi(null);
    setStatus("");
    setError("");

    // Input validation
    if (height === "" || weight === "" || isNaN(height) || isNaN(weight)) {
      setError("Please enter valid numeric values for height and weight.");
      return;
    }

    const heightMeters = parseFloat(height);
    const weightKg = parseFloat(weight);

    if (heightMeters <= 0 || weightKg <= 0) {
      setError("Height and weight must be positive values.");
      return;
    }

    // BMI Calculation Formula: weight (kg) / (height (m) * height (m))
    const calculatedBmi = weightKg / (heightMeters * heightMeters);
    setBmi(calculatedBmi.toFixed(2)); // Display BMI with 2 decimal places
    determineBmiStatus(calculatedBmi);
  };

  // Function to determine BMI status
  const determineBmiStatus = (bmiValue) => {
    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      setStatus("Normal");
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      setStatus("Overweight");
    } else {
      // bmiValue >= 30
      setStatus("Obese");
    }
  };

  // Function to reset all states
  const resetFields = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:scale-105">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 tracking-wide">
          BMI Calculator
        </h1>

        {/* Height Input */}
        <div className="mb-6">
          <label
            htmlFor="height"
            className="block text-lg font-semibold text-gray-700 mb-2"
          >
            Height (meters)
          </label>
          <input
            type="number"
            id="height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="e.g., 1.75"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg transition duration-200 ease-in-out"
          />
        </div>

        {/* Weight Input */}
        <div className="mb-8">
          <label
            htmlFor="weight"
            className="block text-lg font-semibold text-gray-700 mb-2"
          >
            Weight (kilograms)
          </label>
          <input
            type="number"
            id="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g., 70"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg transition duration-200 ease-in-out"
          />
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 text-center text-md mb-6 p-2 bg-red-100 border border-red-300 rounded">
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={calculateBmi}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Calculate BMI
          </button>
          <button
            onClick={resetFields}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Reset
          </button>
        </div>

        {/* BMI Result Display */}
        {bmi !== null && (
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg text-center shadow-inner">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Your BMI:</h2>
            <p className="text-5xl font-extrabold text-blue-700 mb-4 animate-fadeIn">
              {bmi}
            </p>
            <h3 className="text-3xl font-semibold text-gray-700">
              Status:{" "}
              <span
                className={`font-extrabold ${
                  status === "Underweight"
                    ? "text-yellow-600"
                    : status === "Normal"
                    ? "text-green-600"
                    : status === "Overweight"
                    ? "text-orange-600"
                    : "text-red-600" // Obese
                }`}
              >
                {status}
              </span>
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
