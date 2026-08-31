import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link component

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative w-screen min-h-screen bg-cover text-center">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-40" 
           style={{ backgroundImage: "url('/fitness-homepage.jpg')" }}>
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-10 flex justify-between items-center p-6">
        {/* Hamburger Menu */}
        <div className="flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
            <span className="block w-6 h-1 bg-white mb-1"></span>
            <span className="block w-6 h-1 bg-white mb-1"></span>
            <span className="block w-6 h-1 bg-white"></span>
          </button>
        </div>

        {/* Logo, moved to the middle */}
        <h1 className="text-2xl font-bold ml-6">THRIVEMOTION</h1>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex space-x-6 text-lg text-white">
          <li><Link to="/contact" className="hover:text-gray-400">Contact</Link></li>
          <li><Link to="/faq" className="hover:text-gray-400">FAQ</Link></li>
        </ul>
      </nav>

      {/* Mobile Navigation (Hamburger Menu) */}
      {menuOpen && (
  <div
  className="absolute top-20 left-0 w-full text-white p-6"
  style={{ backgroundColor: 'rgba(38, 42, 49, 0.4)', zIndex: 100 }}
>
  <ul>
    <li className="mb-4"><Link to="/dashboard" className="cursor-pointer">Dashboard</Link></li>
    <li className="mb-4"><Link to="/Login" className="cursor-pointer">Log In</Link></li>
    <li className="mb-4"><Link to="/signup" className="cursor-pointer">Sign Up</Link></li>
  </ul>
</div>
)}


      {/* Hero Section */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-8">
        <div className="max-w-2xl">
          <h2 className="text-5xl font-bold leading-tight">
            Energize Your Motion <br /> Elevate Your Life
          </h2>
          <p className="mt-4 text-gray-300">
            Achieve your fitness goals with personalized workouts, guided stretches,
            nutrition advice, and calorie tracking all in one dashboard. Whether you're
            a beginner or advanced, our platform adapts to your experience level, helping
            you achieve your fitness journey. 
          </p>
          <Link to="/signup">
            <button className="mt-6 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition">
              Get Started
            </button>
          </Link>

          {/* Already a Member? Log In Link */}
          <div className="mt-4">
            <p className="text-gray-300">Already a member?</p>
            <Link
              to="/login"
              className="text-orange-500 font-semibold hover:underline"
            >
              Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;