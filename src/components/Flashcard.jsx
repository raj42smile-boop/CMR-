import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const Flashcard = ({ question, answer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 w-full h-80 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div
        className="relative w-full h-full transition-all duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-center border border-gray-100 dark:border-gray-700">
          <span className="text-primary-600 font-semibold mb-4 uppercase tracking-wider text-sm">Question</span>
          <p className="text-xl font-medium">{question}</p>
          <div className="mt-8 text-gray-400 flex items-center gap-2 text-sm">
            <RotateCcw size={16} /> Tap to reveal answer
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden bg-primary-600 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-center text-white"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <span className="text-primary-100 font-semibold mb-4 uppercase tracking-wider text-sm">Answer</span>
          <p className="text-xl font-medium">{answer}</p>
          <div className="mt-8 text-primary-200 flex items-center gap-2 text-sm">
            <RotateCcw size={16} /> Tap to see question
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Flashcard;
