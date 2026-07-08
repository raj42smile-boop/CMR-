import React from 'react';
import { ChevronLeft } from 'lucide-react';

const Navigation = ({ onBack, title }) => {
  return (
    <div className="flex items-center gap-4 mb-6">
      <button
        onClick={onBack}
        className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <h2 className="text-xl font-semibold truncate">{title}</h2>
    </div>
  );
};

export default Navigation;
