import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';

const Quiz = ({ question, options, correctAnswer, onNext }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (index) => {
    if (isSubmitted) return;
    setSelectedOption(index);
    setIsSubmitted(true);
  };

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
      <h3 className="text-xl font-semibold mb-6">{question}</h3>

      <div className="space-y-3">
        {options.map((option, index) => {
          let stateClass = "border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20";

          if (isSubmitted) {
            if (index === correctAnswer) {
              stateClass = "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400";
            } else if (index === selectedOption) {
              stateClass = "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400";
            } else {
              stateClass = "border-gray-200 dark:border-gray-700 opacity-50";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleSubmit(index)}
              disabled={isSubmitted}
              className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 flex items-center justify-between ${stateClass}`}
            >
              <span>{option}</span>
              {isSubmitted && index === correctAnswer && <Check size={20} className="text-green-500" />}
              {isSubmitted && index === selectedOption && index !== correctAnswer && <X size={20} className="text-red-500" />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex justify-end"
          >
            <button
              onClick={() => {
                setSelectedOption(null);
                setIsSubmitted(false);
                onNext(selectedOption === correctAnswer);
              }}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Next Question <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
