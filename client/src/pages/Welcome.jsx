import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/login');
  };

  return (
    <>
      {/* All CSS for the background animation is embedded here */}
      <style>
        {`
          .bg-pan-image {
            background-image: url('https://t4.ftcdn.net/jpg/05/13/89/27/360_F_513892767_sDftE2pC7cLrU6b9SPHpMywXAlqku4ez.jpg');
            background-size: 150% 150%; /* Zoom in slightly to allow for panning */
            animation: pan-image 25s linear infinite alternate;
          }

          @keyframes pan-image {
            0% {
              background-position: 0% 50%;
            }
            100% {
              background-position: 100% 50%;
            }
          }
        `}
      </style>

      {/* Main container with the animated background */}
      <div className="relative flex items-center justify-center h-screen w-screen overflow-hidden bg-pan-image">
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Centered content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-extrabold drop-shadow-xl" style={{ fontFamily: 'sans-serif' }}>
            Devflow
          </h1>
          <p className="text-gray-200 mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-lg">
            Your community for developers to ask, learn, and share knowledge.
          </p>
          <button
            onClick={handleGetStarted}
            className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105 duration-300 ease-in-out"
          >
            Get Started
          </button>
        </div>
      </div>
    </>
  );
};

export default Welcome;