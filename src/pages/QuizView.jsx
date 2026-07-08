import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Quiz from '../components/Quiz';
import ProgressBar from '../components/ProgressBar';
import { Trophy, RefreshCcw, Home } from 'lucide-react';

const QuizView = ({ chapter, onBack, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const quiz = chapter.quiz;

  const handleNext = (isCorrect) => {
    if (isCorrect) setScore(score + 1);

    if (currentIndex < quiz.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const percentage = (score / quiz.length) * 100;

    return (
      <div className="py-6 text-center">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 border border-gray-100 dark:border-gray-700 shadow-xl max-w-md mx-auto">
          <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={48} />
          </div>

          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <p className="text-gray-500 mb-8">You've mastered {chapter.title}</p>

          <div className="text-5xl font-black text-primary-600 mb-2">
            {score}/{quiz.length}
          </div>
          <div className="text-lg font-medium text-gray-600 mb-10">
            Score: {percentage.toFixed(0)}%
          </div>

          <div className="space-y-3">
            <button
              onClick={onComplete}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg transition-all"
            >
              Continue to Next Topic
            </button>
            <button
              onClick={() => {
                setCurrentIndex(0);
                setScore(0);
                setIsFinished(false);
              }}
              className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
            >
              <RefreshCcw size={20} /> Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <Navigation onBack={onBack} title={`${chapter.title} - Quiz`} />

      <ProgressBar current={currentIndex + 1} total={quiz.length} />

      <Quiz
        question={quiz[currentIndex].q}
        options={quiz[currentIndex].options}
        correctAnswer={quiz[currentIndex].a}
        onNext={handleNext}
        key={currentIndex}
      />
    </div>
  );
};

export default QuizView;
