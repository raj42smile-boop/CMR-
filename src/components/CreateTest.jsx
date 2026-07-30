import React, { useState } from 'react';
import { saveTest } from '../services/storage';
import { ArrowLeft, PlayCircle } from 'lucide-react';

export default function CreateTest({ onNavigate }) {
  const [title, setTitle] = useState('');
  const [totalQuestions, setTotalQuestions] = useState(350);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a test title.');
      return;
    }

    const numQuestions = parseInt(totalQuestions, 10);
    if (isNaN(numQuestions) || numQuestions < 1 || numQuestions > 1000) {
      setError('Please enter a valid number of questions (1-1000).');
      return;
    }

    setIsSubmitting(true);

    try {
      const newTest = {
        id: crypto.randomUUID(),
        title: title.trim(),
        totalQuestions: numQuestions,
        answers: {}, // user answers
        answerKey: {}, // correct answers
        isEvaluated: false,
        score: 0,
      };

      await saveTest(newTest);
      onNavigate('sheet', newTest.id);
    } catch (err) {
      setError('Failed to create test. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
      <div className="flex items-center mb-8 gap-4">
        <button
          onClick={() => onNavigate('home')}
          className="text-slate-400 hover:text-slate-700 transition-colors p-2 -ml-2 rounded-full hover:bg-slate-100"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-bold text-slate-800">Create New OMR</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-slate-700 mb-2">
            Test Title / Subject
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Biology Mock Test 1"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white"
            autoFocus
          />
        </div>

        <div>
          <label htmlFor="totalQuestions" className="block text-sm font-semibold text-slate-700 mb-2">
            Number of Questions
          </label>
          <div className="flex items-center gap-3">
            <input
              id="totalQuestions"
              type="number"
              min="1"
              max="1000"
              value={totalQuestions}
              onChange={(e) => setTotalQuestions(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-slate-700 bg-slate-50 focus:bg-white"
            />
            <span className="text-sm font-medium text-slate-400 whitespace-nowrap">Max: 1000</span>
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 mt-8"
        >
          {isSubmitting ? 'Creating...' : 'Start Test'}
          <PlayCircle size={24} className={isSubmitting ? 'animate-spin' : ''} />
        </button>
      </form>
    </div>
  );
}
