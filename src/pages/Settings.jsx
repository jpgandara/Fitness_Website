import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();

  const [currentUsername, setCurrentUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSaveChanges = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/update-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentUsername,
          currentPassword,
          newUsername,
          newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("User information updated successfully!");
        localStorage.setItem("userName", newUsername);
      } else {
        alert("Update failed: " + data.error);
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Server error");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="w-screen min-h-screen bg-gray-100">
      <div className="w-full bg-gray-800 text-white p-4 flex justify-between items-center">
        <div>
          <span className="font-bold mr-4">Thrive Fitness</span>
          <button
            className="bg-blue-500 px-3 py-1 rounded"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
        </div>
        <div>
          <button className="bg-red-500 px-3 py-1 rounded" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto mt-10 p-6">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Account Settings</h2>

          <div className="mb-4">
            <label className="block mb-2 text-gray-700">Current Username</label>
            <input
              type="text"
              value={currentUsername}
              onChange={(e) => setCurrentUsername(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-gray-800"
              placeholder="Enter your current username"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-gray-700">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-gray-800"
              placeholder="Enter your current password"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-gray-700">New Username</label>
            <input
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-gray-800"
              placeholder="Enter new username"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-700">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-gray-800"
              placeholder="Enter new password"
            />
          </div>

          <button
            onClick={handleSaveChanges}
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
