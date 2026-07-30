import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function OMRGrid({
  count,
  answers = {},
  onChange,
  readOnly = false,
  answerKey = null,
  highlightMode = false // true when we want to show correct/incorrect colors based on answerKey
}) {
  const options = ['A', 'B', 'C', 'D'];
  const questions = Array.from({ length: count }, (_, i) => i + 1);

  const getBubbleStyle = (qNum, option) => {
    const isSelected = answers[qNum] === option;
    const isCorrectKey = answerKey && answerKey[qNum] === option;

    let baseClass = "w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-semibold transition-all duration-200 cursor-pointer select-none";

    if (readOnly) {
      baseClass = cn(baseClass, "cursor-default");
    }

    if (highlightMode && answerKey) {
      if (isSelected) {
        if (isCorrectKey) {
          return cn(baseClass, "bg-green-500 border-green-500 text-white"); // Correct answer picked
        } else {
          return cn(baseClass, "bg-red-500 border-red-500 text-white"); // Wrong answer picked
        }
      } else {
        if (isCorrectKey) {
          return cn(baseClass, "bg-green-100 border-green-500 text-green-700 border-dashed"); // Missed correct answer
        } else {
          return cn(baseClass, "border-gray-300 text-gray-400"); // Unselected, incorrect option
        }
      }
    }

    // Normal taking test mode
    if (isSelected) {
      return cn(baseClass, "bg-blue-600 border-blue-600 text-white");
    }

    return cn(baseClass, "border-gray-400 text-gray-500 hover:border-blue-400 hover:text-blue-500");
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {questions.map((qNum) => (
        <div key={qNum} className="flex items-center gap-3 bg-white p-2 rounded border border-gray-100 shadow-sm">
          <span className="w-8 text-right font-medium text-gray-700">{qNum}.</span>
          <div className="flex gap-2">
            {options.map((opt) => (
              <motion.div
                key={opt}
                whileTap={!readOnly ? { scale: 0.9 } : {}}
                className={getBubbleStyle(qNum, opt)}
                onClick={() => {
                  if (!readOnly && onChange) {
                    onChange(qNum, opt);
                  }
                }}
              >
                {opt}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
