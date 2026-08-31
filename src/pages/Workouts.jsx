import React, { useState, useEffect } from "react";

const Workouts = () => {
  const [activityLevel, setActivityLevel] = useState("beginner");
  const [workouts, setWorkouts] = useState([]);                         // Workouts that are displayed
  const [allWorkouts, setAllWorkouts] = useState([]);                   // ← MASTER list to restore from
  const [favorites, setFavorites] = useState([]);
  const [levelLabel, setLevelLabel] = useState("Beginner");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);            // track favorite toggle
  const [showSavedRoutines, setShowSavedRoutines] = useState(false);    // track saved routines toggle
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [showStretchPrompt, setShowStretchPrompt] = useState(true);
  const [showStretchesOnly, setShowStretchesOnly] = useState(false);
  const [allowDumbbells, setAllowDumbbells] = useState(false);          // Dumbbell toggle
  const [routineBuilder, setRoutineBuilder] = useState([]);
  const [routineName, setRoutineName] = useState("");
  const [savedRoutines, setSavedRoutines] = useState([]);

  // Fetch workouts and store a master copy
  useEffect(() => {
    if (showStretchPrompt || showStretchesOnly) return;

    setLevelLabel(activityLevel.charAt(0).toUpperCase() + activityLevel.slice(1));

    const upperBodyMuscles = ["abdominals","chest","biceps","triceps","shoulders","middle back","lats","traps","forearms"];
    const lowerBodyMuscles = ["glutes","hamstrings","quadriceps","calves","adductors","lower back"];
    const bannedWords = ["renegade","turkish","windmill","snatch","clean","olympic"];

    fetch("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json")
      .then(res => res.json())
      .then(data => {
        const allowedEquipments = ["body only"];
        if (activityLevel === "beginner" && allowDumbbells) {
          allowedEquipments.push("dumbbell");
        } else if (activityLevel !== "beginner") {
          allowedEquipments.push("dumbbell");
          if (activityLevel === "advanced") allowedEquipments.push("barbell");
        }

        const filtered = data.filter(ex => {
          const name = ex.name?.toLowerCase() || "";
          const level = ex.level?.toLowerCase() || "beginner";
          const equipment = ex.equipment?.toLowerCase() || "";
          const muscle = ex.primaryMuscles?.[0]?.toLowerCase() || "";
          const isNotStretch = ex.category?.toLowerCase() !== "stretching";

          const levelMatch =
            (activityLevel === "beginner" && level === "beginner") ||
            (activityLevel === "intermediate" && level === "intermediate") ||
            (activityLevel === "advanced" && (level === "intermediate" || level === "advanced"));

          const isValidEquipment = allowedEquipments.some(eq => equipment.includes(eq));
          const isFriendlyName = !bannedWords.some(word => name.includes(word));

          const regionMatch =
            selectedRegion === "all" ||
            (selectedRegion === "upper" && upperBodyMuscles.some(m => muscle.includes(m))) ||
            (selectedRegion === "lower" && lowerBodyMuscles.some(m => muscle.includes(m)));

          return levelMatch && regionMatch && isValidEquipment && isFriendlyName && isNotStretch;
        });

        const simplified = filtered.map(ex => ({
          name: ex.name,
          instructions: ex.instructions,
          images: ex.images?.map(img => `/exercises/${ex.id}/images/${img.split('/').pop()}`) || [],
          equipment: ex.equipment?.toLowerCase() || ""
        }));

        setWorkouts(simplified);
        setAllWorkouts(simplified);      // ← store full list for reset
      });
  }, [activityLevel, selectedRegion, showStretchPrompt, showStretchesOnly, allowDumbbells]);

  // Fetch stretches only
  useEffect(() => {
    if (!showStretchesOnly) return;

    fetch("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json")
      .then(res => res.json())
      .then(data => {
        const stretches = data.filter(ex => ex.category?.toLowerCase() === "stretching");
        const simplified = stretches.map(ex => ({
          name: ex.name,
          instructions: ex.instructions,
          images: ex.images?.map(img => `/exercises/${ex.id}/images/${img.split('/').pop()}`) || [],
          equipment: ex.equipment?.toLowerCase() || ""
        }));
        setWorkouts(simplified);
      });
  }, [showStretchesOnly]);

  // Fetch saved routines from localStorage
  useEffect(() => {
    const routines = JSON.parse(localStorage.getItem("customRoutines")) || [];
    setSavedRoutines(routines);
  }, []);

  const toggleFavorite = workout => {
    if (favorites.some(f => f.name === workout.name)) {
      setFavorites(favorites.filter(f => f.name !== workout.name));
    } else {
      setFavorites([...favorites, workout]);
    }
  };

  const addToRoutine = exercise => {
    if (!routineBuilder.some(e => e.name === exercise.name)) {
      setRoutineBuilder([...routineBuilder, exercise]);
    }
  };

  const removeFromRoutine = name => {
    setRoutineBuilder(routineBuilder.filter(e => e.name !== name));
  };

  const saveRoutine = () => {
    if (!routineName.trim()) {
      alert("Please enter a routine name.");
      return;
    }
    const existing = JSON.parse(localStorage.getItem("customRoutines")) || [];
    existing.push({ name: routineName, exercises: routineBuilder });
    localStorage.setItem("customRoutines", JSON.stringify(existing));
    alert("Routine saved!");
    setRoutineBuilder([]);
    setRoutineName("");
    setSavedRoutines(existing);
  };

  const handleSavedRoutineClick = routine => {
    setWorkouts(routine.exercises);
    setRoutineBuilder([]);
  };

  const handleDeleteRoutine = name => {
    const updated = savedRoutines.filter(r => r.name !== name);
    setSavedRoutines(updated);
    localStorage.setItem("customRoutines", JSON.stringify(updated));
  };

  const displayedWorkouts = showFavorites
    ? favorites
    : workouts.filter(w =>
        w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        w.instructions.some(instr => instr.toLowerCase().includes(searchTerm.toLowerCase()))
      );

  return (
    <div
      className="min-h-screen w-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: 'url("/workouts.jpg")' }}
    >
      <div className="w-full bg-gray-900 text-white py-4 px-6 fixed top-0 left-0 shadow-md z-10">
        <nav className="flex space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/login" className="hover:underline">Login</a>
          <a href="/signup" className="hover:underline">Sign Up</a>
          <a href="/dashboard" className="hover:underline">Dashboard</a>
          <a href="/workouts" className="hover:underline">Workouts</a>
        </nav>
      </div>

      <div className="pt-20 flex justify-center">
        <div className="bg-black bg-opacity-80 p-6 rounded text-white w-11/12 max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">My Workouts</h1>
          <h2 className="text-xl font-semibold mb-4">{levelLabel} Workouts</h2>

          {showStretchPrompt && (
            <div className="bg-red-600 text-black p-4 rounded mb-6 text-center shadow-md">
              <p className="font-semibold text-lg mb-2">⚠️ Have you stretched yet?</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowStretchPrompt(false)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                >
                  Yes, I'm ready!
                </button>
                <button
                  onClick={() => {
                    setShowStretchesOnly(true);
                    setShowStretchPrompt(false);
                  }}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                >
                  No, show me stretches
                </button>
              </div>
            </div>
          )}

          {showStretchesOnly && (
            <div className="mb-4 text-center">
              <button
                onClick={() => {
                  setShowStretchesOnly(false);
                  setShowStretchPrompt(false);
                }}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded"
              >
                Done Stretching – Show Workouts
              </button>
            </div>
          )}

          {!showStretchesOnly && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="mb-2 sm:mb-0">
                  <label className="mr-2 font-semibold">Choose Level:</label>
                  <select
                    value={activityLevel}
                    onChange={e => {
                      setActivityLevel(e.target.value);
                      setShowStretchPrompt(true);
                      setAllowDumbbells(false);
                    }}
                    className="p-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <button
                  onClick={() => setShowFavorites(!showFavorites)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
                >
                  {showFavorites ? "Show All Workouts" : "View Favorites"}
                </button>
                <button
                  onClick={() => {
                    if (showSavedRoutines) {
                      setShowSavedRoutines(false);
                      setShowFavorites(false);
                      setWorkouts(allWorkouts);
                    } else {
                      setShowSavedRoutines(true);
                    }
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
                >
                  {showSavedRoutines ? "Show All Workouts" : "View Saved Routines"}
                </button>
              </div>

              {/* SEARCH BAR */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search workouts…"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full p-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
                />
              </div>

              {activityLevel === "beginner" && (
                <label className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={allowDumbbells}
                    onChange={() => setAllowDumbbells(!allowDumbbells)}
                    className="mr-2"
                  />
                  Include dumbbell exercises
                </label>
              )}
            </>
          )}

          {showSavedRoutines && (
            <div className="w-full bg-gray-800 text-white p-4 rounded mt-4">
              <h2 className="text-xl font-semibold">Saved Routines</h2>
              {savedRoutines.length === 0 ? (
                <p>No saved routines yet.</p>
              ) : (
                savedRoutines.map((routine, index) => (
                  <div
                    key={index}
                    className="mt-4 cursor-pointer"
                    onClick={() => handleSavedRoutineClick(routine)}
                  >
                    <h3 className="text-lg">{routine.name}</h3>
                    <button
                      onClick={() => handleDeleteRoutine(routine.name)}
                      className="mt-2 text-red-500 hover:text-red-700"
                    >
                      Delete Routine
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          <div className="flex gap-2 mb-4 mt-4">
            <button
              onClick={() => setSelectedRegion("all")}
              className={`px-4 py-2 rounded ${
                selectedRegion === "all" ? "bg-indigo-600" : "bg-gray-700"
              } text-white`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedRegion("upper")}
              className={`px-4 py-2 rounded ${
                selectedRegion === "upper" ? "bg-indigo-600" : "bg-gray-700"
              } text-white`}
            >
              Upper Body
            </button>
            <button
              onClick={() => setSelectedRegion("lower")}
              className={`px-4 py-2 rounded ${
                selectedRegion === "lower" ? "bg-indigo-600" : "bg-gray-700"
              } text-white`}
            >
              Lower Body
            </button>
          </div>

          <div className="max-h-[70vh] overflow-y-auto pr-2 space-y-10">
            {displayedWorkouts.map((workout, index) => (
              <div
                key={index}
                className="p-4 bg-gray-700 text-white rounded hover:bg-gray-600 transition relative"
              >
                <h3 className="text-lg font-semibold mb-1">{workout.name}</h3>
                {workout.equipment?.includes("dumbbell") && (
                  <p className="text-sm text-yellow-400 italic">Dumbbells required</p>
                )}
                {workout.equipment?.includes("barbell") && (
                  <p className="text-sm text-red-400 italic">Barbell required</p>
                )}
                {workout.images && workout.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 my-3">
                    {workout.images.map((imgSrc, i) => (
                      <img
                        key={i}
                        src={imgSrc}
                        alt={`${workout.name} ${i + 1}`}
                        onError={e => {
                          e.target.onerror = null;
                          e.target.src = "/placeholder.jpg";
                        }}
                        className="h-40 w-auto object-contain rounded shadow"
                      />
                    ))}
                  </div>
                )}
                {workout.instructions && workout.instructions.length > 0 && (
                  <ul className="list-disc ml-6 text-sm">
                    {workout.instructions.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                )}
                <button
                  onClick={() => toggleFavorite(workout)}
                  className="absolute top-4 right-4 text-xl"
                  title="Toggle Favorite"
                >
                  {favorites.find(f => f.name === workout.name) ? "⭐" : "☆"}
                </button>
                <button
                  onClick={() => addToRoutine(workout)}
                  className="mt-2 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-white text-sm"
                >
                  ➕ Add to Routine
                </button>
              </div>
            ))}
            {displayedWorkouts.length === 0 && (
              <p className="text-center text-gray-400">No workouts found.</p>
            )}
          </div>
        </div>
      </div>

      <div
        className="fixed top-20 right-4 w-72 bg-black text-white p-4 shadow-lg rounded-lg z-20"
        style={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <h3 className="text-lg font-semibold mb-2">Build Your Routine</h3>
        <div className="flex flex-wrap gap-2 mb-2">
          {routineBuilder.map((ex, idx) => (
            <div key={idx} className="bg-blue-500 px-2 py-1 rounded text-sm flex items-center">
              {ex.name}
              <button onClick={() => removeFromRoutine(ex.name)} className="ml-2 text-red-300">✕</button>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Routine name"
            value={routineName}
            onChange={e => setRoutineName(e.target.value)}
            className="p-2 rounded bg-gray-700 text-white placeholder-gray-300 w-full"
          />
          <button
            onClick={saveRoutine}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white"
          >
            Save Routine
          </button>
        </div>
      </div>
    </div>
  );
};

export default Workouts;
