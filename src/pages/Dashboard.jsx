import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  // Calorie & Macro States with localStorage persistence
  const [calorieGoal, setCalorieGoal] = useState(() => Number(localStorage.getItem("calorieGoal")) || 0);
  const [caloriesConsumed, setCaloriesConsumed] = useState(() => Number(localStorage.getItem("caloriesConsumed")) || 0);
  const [proteinGoal, setProteinGoal] = useState(() => Number(localStorage.getItem("proteinGoal")) || 0);
  const [carbsGoal, setCarbsGoal] = useState(() => Number(localStorage.getItem("carbsGoal")) || 0);
  const [fatsGoal, setFatsGoal] = useState(() => Number(localStorage.getItem("fatsGoal")) || 0);
  const [proteinConsumed, setProteinConsumed] = useState(() => Number(localStorage.getItem("proteinConsumed")) || 0);
  const [carbsConsumed, setCarbsConsumed] = useState(() => Number(localStorage.getItem("carbsConsumed")) || 0);
  const [fatsConsumed, setFatsConsumed] = useState(() => Number(localStorage.getItem("fatsConsumed")) || 0);

  // Nutrition Tracker States (manual entry)
  const [showNutritionTracker, setShowNutritionTracker] = useState(false);
  const [foodName, setFoodName] = useState("");
  const [foodCalories, setFoodCalories] = useState("");
  const [foodProtein, setFoodProtein] = useState("");
  const [foodCarbs, setFoodCarbs] = useState("");
  const [foodFats, setFoodFats] = useState("");
  const [foodEntries, setFoodEntries] = useState(() => {
    const savedEntries = localStorage.getItem("foodEntries");
    return savedEntries ? JSON.parse(savedEntries) : [];
  });

  // Retrieve user name from localStorage (or default to "User")
  const userName = localStorage.getItem("userName") || "User";
  const userData = JSON.parse(localStorage.getItem("userData"));

  // Progress Calculations (guard against division by 0)
  const progress = calorieGoal ? Math.min((caloriesConsumed / calorieGoal) * 100, 100) : 0;
  const proteinProgress = proteinGoal ? Math.min((proteinConsumed / proteinGoal) * 100, 100) : 0;
  const carbsProgress = carbsGoal ? Math.min((carbsConsumed / carbsGoal) * 100, 100) : 0;
  const fatsProgress = fatsGoal ? Math.min((fatsConsumed / fatsGoal) * 100, 100) : 0;

  // Save state to localStorage whenever values change
  useEffect(() => { localStorage.setItem("calorieGoal", calorieGoal); }, [calorieGoal]);
  useEffect(() => { localStorage.setItem("caloriesConsumed", caloriesConsumed); }, [caloriesConsumed]);
  useEffect(() => { localStorage.setItem("proteinGoal", proteinGoal); }, [proteinGoal]);
  useEffect(() => { localStorage.setItem("carbsGoal", carbsGoal); }, [carbsGoal]);
  useEffect(() => { localStorage.setItem("fatsGoal", fatsGoal); }, [fatsGoal]);
  useEffect(() => { localStorage.setItem("proteinConsumed", proteinConsumed); }, [proteinConsumed]);
  useEffect(() => { localStorage.setItem("carbsConsumed", carbsConsumed); }, [carbsConsumed]);
  useEffect(() => { localStorage.setItem("fatsConsumed", fatsConsumed); }, [fatsConsumed]);
  useEffect(() => { localStorage.setItem("foodEntries", JSON.stringify(foodEntries)); }, [foodEntries]);

  // Handler to toggle Nutrition Tracker panel when Food button is clicked
  const handleNutritionClick = () => {
    setShowNutritionTracker(!showNutritionTracker);
  };

  const handleAddFoodEntry = () => {
    // Check if foodName is numeric. isNaN returns false if foodName is a valid number.
    if (foodName.trim() !== "" && !isNaN(foodName)) {
      alert("Food name cannot be numeric. Please enter a valid food name.");
      return;
    }

    // Validate the numeric input fields to ensure positive numbers
    if (
      foodCalories <= 0 ||
      foodProtein < 0 ||
      foodCarbs < 0 ||
      foodFats < 0 ||
      isNaN(foodCalories) ||
      isNaN(foodProtein) ||
      isNaN(foodCarbs) ||
      isNaN(foodFats)
    ) {
      alert("Please enter valid positive values for all fields.");
      return;
    }

    const entry = {
      foodName,
      calories: parseFloat(foodCalories) || 0,
      protein: parseFloat(foodProtein) || 0,
      carbs: parseFloat(foodCarbs) || 0,
      fats: parseFloat(foodFats) || 0,
    };

    setFoodEntries([...foodEntries, entry]);

    // Update overall totals
    setCaloriesConsumed(caloriesConsumed + entry.calories);
    setProteinConsumed(proteinConsumed + entry.protein);
    setCarbsConsumed(carbsConsumed + entry.carbs);
    setFatsConsumed(fatsConsumed + entry.fats);

    // Clear the form fields
    setFoodName("");
    setFoodCalories("");
    setFoodProtein("");
    setFoodCarbs("");
    setFoodFats("");
  };

  const handleLogout = () => {
    // Remove user data and reset calorie-related data from localStorage
    localStorage.removeItem("userName");
    localStorage.removeItem("userData");
    localStorage.removeItem("calorieGoal");
    localStorage.removeItem("caloriesConsumed");
    localStorage.removeItem("proteinGoal");
    localStorage.removeItem("carbsGoal");
    localStorage.removeItem("fatsGoal");
    localStorage.removeItem("proteinConsumed");
    localStorage.removeItem("carbsConsumed");
    localStorage.removeItem("fatsConsumed");
    
    // Reset the state values to zero
    setCalorieGoal(0);
    setCaloriesConsumed(0);
    setProteinGoal(0);
    setCarbsGoal(0);
    setFatsGoal(0);
    setProteinConsumed(0);
    setCarbsConsumed(0);
    setFatsConsumed(0);

    // Optionally reset the food entries state
    setFoodEntries([]);

    alert("Logged out successfully!");
    navigate("/login");
  };

  // Handler to remove a food entry
  const handleRemoveFoodEntry = (index) => {
    // Create a new array excluding the entry at the provided index
    const newFoodEntries = foodEntries.filter((_, i) => i !== index);

    // Update the state with the new array of food entries
    setFoodEntries(newFoodEntries);

    // Optionally update the overall totals after removing the entry
    const removedEntry = foodEntries[index]; // The entry that was removed
    setCaloriesConsumed(caloriesConsumed - removedEntry.calories);
    setProteinConsumed(proteinConsumed - removedEntry.protein);
    setCarbsConsumed(carbsConsumed - removedEntry.carbs);
    setFatsConsumed(fatsConsumed - removedEntry.fats);
  };

  return (
    <div
      className="w-screen min-h-screen flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/dashboard.jpg')" }}
    >
      {/* Top Bar */}
      <div className="fixed top-0 left-0 w-full bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
        <div className="flex items-center">
          <h2 className="text-lg font-bold ml-4">Thrive Fitness</h2>
          {/* Workouts button now navigates to a separate page */}
          <button
            className="ml-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-500"
            onClick={() => navigate("/workouts")}
          >
            Workouts
          </button>
          <button
            className="ml-2 px-4 py-2 bg-green-600 rounded hover:bg-green-500"
            onClick={handleNutritionClick}
          >
            Food
          </button>
        </div>
        <div className="flex items-center">
          <h2 className="text-lg font-bold mr-4">Hello, {userName}</h2>
          <button 
         className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 mr-2"
         onClick={() => navigate("/settings")}
          >
          Settings
          </button>
          <button
            className="px-4 py-2 bg-red-600 rounded hover:bg-red-500"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Main Content: Calorie Counter, Macro Breakdown, and Nutrition Tracker */}
      <div className="w-screen min-h-screen flex flex-col items-center justify-center p-6 pt-20">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Calorie Counter */}
          <div className="bg-gray-200 p-6 rounded-lg shadow-md w-full text-black max-w-md text-center">
            <h2 className="text-xl font-bold text-gray-900">Calorie Counter</h2>
{(() => {
  const gender = userData?.gender;
  const weight = userData?.weight;
  const height = userData?.height;
  const age = userData?.age;
  const activity = userData?.activity_level;
  const goal = userData?.goal;

  if (!gender || !weight || !height || !age || !activity || !goal) return null;

  const weightKg = weight * 0.4536;
  const heightCm = height * 2.54;
  let bmr = gender === "male"
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const activityMap = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    heavy: 1.725,
  };

  const tdee = bmr * (activityMap[activity] || 1.2);
  let adjustedCalories = goal === "lose" ? tdee - 500 : goal === "gain" ? tdee + 300 : tdee;

  let [pRatio, cRatio, fRatio] = goal === "lose"
    ? [0.4, 0.3, 0.3]
    : goal === "gain"
    ? [0.3, 0.5, 0.2]
    : [0.3, 0.4, 0.3];

  const rec = {
    calories: Math.round(adjustedCalories),
    protein: Math.round((adjustedCalories * pRatio) / 4),
    carbs: Math.round((adjustedCalories * cRatio) / 4),
    fats: Math.round((adjustedCalories * fRatio) / 9)
  };

  const weeklyChange = Math.abs(((adjustedCalories - tdee) * 7) / 3500).toFixed(1);
  const changeText = goal === "maintain"
  ? "You are maintaining your current weight."
  : `Estimated weight ${goal === "lose" ? "loss" : "gain"}: ${weeklyChange} lb/week`;


  return (
    <div className="bg-blue-100 p-4 rounded-lg shadow-md text-black mb-4 mt-2">
      <h3 className="text-md font-bold mb-1">Recommended Daily Targets</h3>
      <p>Calories: <strong>{rec.calories}</strong> kcal</p>
      <p>Protein: <strong>{rec.protein}</strong> g</p>
      <p>Carbs: <strong>{rec.carbs}</strong> g</p>
      <p>Fats: <strong>{rec.fats}</strong> g</p>
      <p className="mt-2 text-sm font-semibold text-gray-800">{changeText}</p>

    </div>
  );
})()}
            <div className="mt-4">
              <label className="block text-gray-700">Set Your Daily Calorie Goal:</label>
              <input
                type="number"
                value={calorieGoal}
                onChange={(e) => setCalorieGoal(Number(e.target.value))}
                className="mt-2 p-2 border rounded w-full"
              />
              <p>Calories Remaining: {calorieGoal - caloriesConsumed} kcal</p> {/* Remaining Calories */}
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">Enter Calories Consumed:</label>
              <input
                type="number"
                value={caloriesConsumed}
                onChange={(e) => setCaloriesConsumed(Number(e.target.value))}
                className="mt-2 p-2 border rounded w-full"
              />
            </div>
            <p className="mt-4 text-lg font-semibold text-gray-900">
              {caloriesConsumed} kcal consumed out of {calorieGoal} kcal goal
            </p>
            <div className="w-full bg-gray-300 rounded-full h-6 mt-4">
              <div
                className="bg-blue-600 h-6 rounded-full text-black flex items-center justify-center"
                style={{ width: `${progress}%` }}
              >
                {progress.toFixed(0)}%
              </div>
            </div>
          </div>
          {/* Macro Breakdown */}
          <div className="bg-gray-200 p-6 rounded-lg shadow-md w-full text-black max-w-md text-center">
            <h2 className="text-xl font-bold text-gray-900">Macronutrient Breakdown</h2>
            {[
              ["Protein", proteinGoal, proteinConsumed, setProteinGoal, setProteinConsumed, proteinProgress],
              ["Carbs", carbsGoal, carbsConsumed, setCarbsGoal, setCarbsConsumed, carbsProgress],
              ["Fats", fatsGoal, fatsConsumed, setFatsGoal, setFatsConsumed, fatsProgress],
            ].map(([label, goal, consumed, setGoal, setConsumed, macroProgress]) => (
              <div key={label} className="mt-4">
                <label className="block text-gray-700">
                  Set {label} Goal (g):
                </label>
                <input
                  type="number"
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                  className="mt-2 p-2 border rounded w-full"
                />
                <label className="block text-gray-700">
                  Enter {label} Consumed (g):
                </label>
                <input
                  type="number"
                  value={consumed}
                  onChange={(e) => setConsumed(Number(e.target.value))}
                  className="mt-2 p-2 border rounded w-full"
                />
                <p className="mt-2 text-red-500">
                  {consumed}g {label} consumed out of {goal}g goal
                </p>
                <div className="w-full bg-gray-300 rounded-full h-6 mt-2">
                  <div
                    className="bg-green-600 h-6 rounded-full text-black flex items-center justify-center"
                    style={{ width: `${macroProgress}%` }}
                  >
                    {macroProgress.toFixed(0)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Nutrition Tracker Panel */}
          {showNutritionTracker && (
            <div className="bg-gray-800 text-white p-4 rounded shadow-md w-120 max-h-[80vh] overflow-y-auto">
              <h3 className="text-lg font-bold mb-2">Nutrition Tracker</h3>
              <label className="block mb-1 text-sm">Food Name:</label>
              <input
                type="text"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                placeholder="e.g., Apple"
                className="w-full p-1 rounded text-white mb-2 border border-black"
              />
              <label className="block mb-1 text-sm">Calories:</label>
              <input
                type="number"
                value={foodCalories}
                onChange={(e) => setFoodCalories(e.target.value)}
                placeholder="e.g., 95"
                className="w-full p-1 rounded text-white mb-2 border border-black"
              />
              <label className="block mb-1 text-sm">Protein (g):</label>
              <input
                type="number"
                value={foodProtein}
                onChange={(e) => setFoodProtein(e.target.value)}
                placeholder="e.g., 0.5"
                className="w-full p-1 rounded text-white mb-2 border border-black"
              />
              <label className="block mb-1 text-sm">Carbs (g):</label>
              <input
                type="number"
                value={foodCarbs}
                onChange={(e) => setFoodCarbs(e.target.value)}
                placeholder="e.g., 25"
                className="w-full p-1 rounded text-white mb-2 border border-black"
              />
              <label className="block mb-1 text-sm">Fats (g):</label>
              <input
                type="number"
                value={foodFats}
                onChange={(e) => setFoodFats(e.target.value)}
                placeholder="e.g., 0.3"
                className="w-full p-1 rounded text-white mb-2 border border-black"
              />
              <button
                onClick={handleAddFoodEntry}
                className="w-full py-1 bg-blue-600 rounded hover:bg-blue-500 text-white text-sm mb-2"
              >
                Add Food Entry
              </button>
              <div className="border border-gray-600 rounded p-2 max-h-60 overflow-y-auto">
                <h4 className="text-md font-bold mb-1">Food Entries:</h4>
                <ul className="text-xs">
                  {foodEntries.map((entry, index) => (
                    <li key={index} className="mb-1 flex justify-between items-center">
                      <span>
                        {entry.foodName}: {entry.calories} kcal, {entry.protein}g protein, {entry.carbs}g carbs, {entry.fats}g fats
                      </span>
                      <button
                        onClick={() => handleRemoveFoodEntry(index)}
                        className="ml-2 text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                  {foodEntries.length === 0 && (
                    <li className="text-gray-400">No entries yet</li>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
