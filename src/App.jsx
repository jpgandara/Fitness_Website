import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";  
import Login from "./pages/Login";  
import Dashboard from "./pages/Dashboard"; 
import SignUp from "./pages/SignUp";
import Workouts from "./pages/Workouts";
import Settings from "./pages/Settings"; // Import the new Settings component
import FAQ from "./pages/FAQ";


function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white">
        <Link to="/" className="mr-4">Home</Link>
        <Link to="/Login" className="mr-4">Login</Link>
        <Link to="/Signup" className="mr-4">Sign Up</Link>
        <Link to="/Dashboard" className="mr-4">Dashboard</Link>
        <Link to="/Workouts" className="mr-4">Workouts</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<SignUp />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Workouts" element={<Workouts />} />
        <Route path="/Settings" element={<Settings />} /> {/* Add this new route */}
        <Route path="/faq" element={<FAQ />} />


      </Routes>
    </Router>
  );
}

export default App;