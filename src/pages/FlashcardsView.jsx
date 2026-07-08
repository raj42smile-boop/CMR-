import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

const FlashcardsView = ({ chapter, onBack, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flashcards = chapter.flashcards;

  const nextCard = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="py-6">
      <Navigation onBack={onBack} title={`${chapter.title} - Flashcards`} />

      <ProgressBar current={currentIndex + 1} total={flashcards.length} />

      <div className="max-w-md mx-auto">
        <Flashcard
          question={flashcards[currentIndex].q}
          answer={flashcards[currentIndex].a}
          key={currentIndex}
        />

        <div className="mt-10 flex items-center justify-between">
          <button
            onClick={prevCard}
            disabled={currentIndex === 0}
            className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-md disabled:opacity-30 transition-all hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <ChevronLeft size={28} />
          </button>

          <span className="font-bold text-gray-500">
            {currentIndex + 1} / {flashcards.length}
          </span>

          {currentIndex === flashcards.length - 1 ? (
            <button
              onClick={onComplete}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-all"
            >
              <Check size={20} /> Finish
            </button>
          ) : (
            <button
              onClick={nextCard}
              className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-md transition-all hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashcardsView;
