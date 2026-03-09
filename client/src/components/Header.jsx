import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Added useNavigate

const Header = () => {
  const [searchTerm, setSearchTerm] = useState(""); // State for the search input
  const navigate = useNavigate(); // Hook for navigation

  // Function to handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Redirects to /questions with the search parameter 'q'
      navigate(`/questions?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm(""); // Optional: Clear search after hitting enter
    }
  };

  return (
    <header className="bg-white dark:bg-slate-900 sticky top-0 z-20 shadow-sm border-b dark:border-slate-800 transition-colors duration-300">
      <nav className="w-full px-8 lg:px-16 h-20 flex items-center justify-between">
        
        {/* 1. Left Section: Logo AND Links */}
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="https://media.istockphoto.com/id/2169662955/photo/question-mark-and-lamp-bulb-brainstorm-and-ideas-3d-rendering.jpg?s=612x612&w=0&k=20&c=0jZPJAUxfEWN94zkpZjr4SWMiS73KQ3H0-WMXLPDMJ8=" 
              alt="Logo" 
              className="h-8 w-8 rounded" 
            />
            <span className="font-bold text-slate-800 dark:text-white text-2xl">
              Dev<span className="font-normal text-slate-500">flow</span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-lg font-medium text-slate-600 dark:text-slate-300">
            <li>
              <Link to="/about" className="hover:text-black dark:hover:text-white transition-colors">About</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-black dark:hover:text-white transition-colors">Products</Link>
            </li>
            <li>
              <Link to="/teams" className="hover:text-black dark:hover:text-white transition-colors">For Teams</Link>
            </li>
          </ul>
        </div>

        {/* 2. Middle Section: Search Bar */}
        <div className="flex-1 flex justify-center px-6">
          <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl relative">
            <input
              className="block w-full px-10 py-2.5 text-sm border border-gray-300 dark:border-slate-700 rounded-md dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
              placeholder="Search appropriate solutions across DevFlow..."
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} // Update state on change
            />
            <span className="absolute left-3 top-3 text-slate-400">🔍</span>
          </form>
        </div>

        {/* 3. Right Section: Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-5 py-2 rounded-md text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            Log in
          </Link>
          <Link to="/signup" className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
            Sign up
          </Link>
        </div>

      </nav>
    </header>
  );
};

export default Header;