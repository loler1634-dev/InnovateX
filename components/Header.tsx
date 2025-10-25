
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-4 sm:p-6 border-b border-gray-700/50 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
        INERTIA
      </h1>
      <p className="text-center text-sm text-gray-400 mt-1">Your Personal Hub for Focused Learning</p>
    </header>
  );
};

export default Header;
