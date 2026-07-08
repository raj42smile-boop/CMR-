import React from 'react';
import { Home } from 'lucide-react';

const Header = ({ onHome }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div
          onClick={onHome}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-primary-600 p-2 rounded-xl text-white group-hover:rotate-12 transition-transform">
            <Home size={20} />
          </div>
          <h1 className="text-xl font-black tracking-tighter">
            CMR<span className="text-primary-600">2017</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Offline Mode</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
