import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // New states to manage forgot password flow
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState(""); // For resetting password
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false); // To track if the answer is correct

  // State to store user data including recommended daily targets
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();  // Initialize navigate for redirection

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    const email = formData.email;

    const response = await fetch("http://127.0.0.1:5000/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    if (response.ok) {
      // Show the security question to the user
      setSecurityQuestion(data.securityQuestion);
      setIsForgotPassword(true); // Proceed to security question screen
    } else {
      alert(data.error);
    }
  };

  const handleAnswerSecurityQuestion = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/verify-security-answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        securityAnswer: securityAnswer,
      }),
    });

    const data = await response.json();
    if (response.ok) {
      // If the answer is correct, allow the user to reset the password
      setIsAnswerCorrect(true);
    } else {
      alert(data.error || "Incorrect answer. Please try again.");
      setIsAnswerCorrect(false); // Reset answer correctness
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        securityAnswer: securityAnswer,
        newPassword: newPassword,
      }),
    });

    const data = await response.json();
    if (response.ok) {
      alert("Password reset successful!");
      navigate("/login");
    } else {
      alert(data.error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");

        // Clear any previous user data in localStorage to avoid persisting old data
        localStorage.removeItem("userData");

        // Save new user data to localStorage, including recommended daily targets
        localStorage.setItem("userData", JSON.stringify(data.user));

        // Store user data in state as well
        setUserData(data.user);
        localStorage.setItem("userName", data.user.name);


        navigate("/dashboard");
      } else {
        alert(data.error || "Invalid credentials");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error: Unable to connect to the server");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen w-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/fitness-loginpage.jpg')" }}
    >
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="FitFlex Logo" className="w-80 h-30" />
        </div>
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Welcome to ThriveMotion Fitness
        </h2>
        <p className="text-center text-gray-600">Please login to your account</p>

        {isForgotPassword ? (
          // Forgot Password Flow
          !isAnswerCorrect ? (
            <form className="mt-6 text-red-400 w-full" onSubmit={handleAnswerSecurityQuestion}>
              <div className="mb-4">
                <label className="block text-gray-700">Security Question</label>
                <p>{securityQuestion}</p>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">Security Answer</label>
                <input
                  type="text"
                  name="securityAnswer"
                  placeholder="Enter your answer"
                  className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                  value={securityAnswer}
                  onChange={(e) => setSecurityAnswer(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full mt-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
              >
                Verify Answer
              </button>
            </form>
          ) : (
            <form className="mt-6 w-full" onSubmit={handleResetPassword}>
              <div className="mb-4">
                <label className="block text-gray-700">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Enter new password"
                  className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-black placeholder-gray-500"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full mt-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
              >
                Reset Password
              </button>
            </form>
          )
        ) : (
          // Regular Login Flow
          <form className="mt-6 w-full" onSubmit={handleSubmit}>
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
            <div className="mt-4">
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
            <button
              type="submit"
              className="w-full mt-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition"
            >
              Log In
            </button>
          </form>
        )}

        <p className="text-center text-gray-600 mt-4">
          <a
            href="/forgot-password"
            className="text-orange-500 hover:underline"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </a>
        </p>
        <p className="text-center text-gray-600 mt-2">
          Don't have an account?{" "}
          <a href="/signup" className="text-orange-500 font-semibold">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
