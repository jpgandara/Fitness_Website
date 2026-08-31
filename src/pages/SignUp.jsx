import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate from react-router-dom

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    height: "",         // Feet input
    heightInches: "",   // Inches input
    weight: "",
    goalWeight: "",
    gender: "",
    activityLevel: "",
    goal: "",
  });

  // Add state for the security question and answer
  const [securityQuestion, setSecurityQuestion] = useState(""); // New state for security question
  const [securityAnswer, setSecurityAnswer] = useState(""); // New state for security answer

  const navigate = useNavigate(); // Initialize the navigate function

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert feet and inches into a total height in inches (numeric value)
    const feet = parseInt(formData.height, 10);
    const inches = parseInt(formData.heightInches, 10);
    const totalHeight = (isNaN(feet) ? 0 : feet * 12) + (isNaN(inches) ? 0 : inches);

    // Create payload by replacing height with the numeric totalHeight
    const payload = { 
      ...formData, 
      height: totalHeight, 
      securityQuestion, 
      securityAnswer // Send the security question and answer
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message);

        // Store the new user’s display name so Dashboard can read it immediately
        localStorage.setItem("userName", data.user.name);

        navigate("/login");
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen w-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/dashboard.jpg')" }} // Add the path to your image here
    >
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-4xl">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="ThriveMotion Logo" className="w-80 h-30" />
        </div>
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-6">
          Create an Account
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Join us and start your fitness journey
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Password and Age */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700">Age</label>
              <input
                type="number"
                name="age"
                placeholder="Age"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.age}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Height and Weight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700">Height (ft, in)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="height"
                  placeholder="ft"
                  className="w-1/2 px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                  value={formData.height}
                  onChange={handleChange}
                />
                <input
                  type="number"
                  name="heightInches"
                  placeholder="in"
                  className="w-1/2 px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                  value={formData.heightInches}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700">Weight (in lb)</label>
              <input
                type="number"
                name="weight"
                placeholder="Weight"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Goal Weight and Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700">Goal Weight (in lb)</label>
              <input
                type="number"
                name="goalWeight"
                placeholder="Goal Weight"
                className="w-full px-4 py-2	border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.goalWeight}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700">Gender</label>
              <select
                name="gender"
                className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          {/* Activity Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700">Activity Level</label>
              <select
                name="activityLevel"
                className="w-full px-4 py-2	border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                value={formData.activityLevel}
                onChange={handleChange}
              >
                <option value="">Select Activity Level</option>
                <option value="sedentary">Sedentary (office job)</option>
                <option value="light">Light Exercise (1-2 days/week)</option>
                <option value="moderate">Moderate Exercise (3-5 days/week)</option>
                <option value="heavy">Heavy Exercise (6-7 days/week)</option>
              </select>
            </div>
          </div>

          {/* Fitness Goal */}
          <div>
            <label className="block text-gray-700">Fitness Goal</label>
            <select
              name="goal"
              className="w-full px-4 py-2	border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
              value={formData.goal}
              onChange={handleChange}
            >
              <option value="">Select Your Goal</option>
              <option value="lose">Lose Weight (Cut)</option>
              <option value="maintain">Maintain</option>
              <option value="gain">Gain Muscle (Bulk)</option>
            </select>
          </div>

          {/* Security Question */}
          <div>
            <label className="block text-gray-700">Security Question</label>
            <select
              name="securityQuestion"
              className="w-full px-4 py-2	border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
              value={securityQuestion}
              onChange={(e) => setSecurityQuestion(e.target.value)}
            >
              <option value="">Select a Security Question</option>
              <option value="What was the name of your first pet?">
                What was the name of your first pet?
              </option>
              <option value="What is your mother's maiden name?">
                What is your mother's maiden name?
              </option>
              <option value="What was the name of your elementary school?">
                What was the name of your elementary school?
              </option>
              <option value="What was the make of your first car?">
                What was the make of your first car?
              </option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700">Security Answer</label>
            <input
              type="text"
              name="securityAnswer"
              placeholder="Enter the answer to your security question"
              className="w-full px-4 py-2	border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
              value={securityAnswer}
              onChange={(e) => setSecurityAnswer(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-2	bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-orange-500 font-semibold">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
