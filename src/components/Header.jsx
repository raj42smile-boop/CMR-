import React from 'react';
import { BookOpen, Home } from 'lucide-react';

const Header = ({ onHome }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onHome}
        >
          <div className="p-2 bg-primary-600 rounded-lg text-white group-hover:bg-primary-500 transition-colors">
            <BookOpen size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">CMR 2017 <span className="text-primary-600">Pro</span></h1>
        </div>

        <button
          onClick={onHome}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          title="Home"
        >
          <Home size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
