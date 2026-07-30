import React, { useState, useEffect, useCallback } from 'react';
import { getTestById, saveTest } from '../services/storage';
import { ArrowLeft, Save, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for Tailwind classes
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const OPTIONS = ['A', 'B', 'C', 'D'];

export default function OmrSheet({ testId, onNavigate }) {
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [answerKey, setAnswerKey] = useState({});
  const [mode, setMode] = useState('solve'); // 'solve', 'evaluate', 'results'
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadTest();
  }, [testId]);

  const loadTest = async () => {
    if (!testId) return;
    setLoading(true);
    const loadedTest = await getTestById(testId);
    if (loadedTest) {
      setTest(loadedTest);
      setAnswers(loadedTest.answers || {});
      setAnswerKey(loadedTest.answerKey || {});
      if (loadedTest.isEvaluated) {
        setMode('results');
      }
    }
    setLoading(false);
  };

  const handleOptionClick = (questionNumber, option) => {
    if (mode === 'results') return; // Cannot edit in results mode

    const currentAnswers = mode === 'solve' ? answers : answerKey;
    const setFunc = mode === 'solve' ? setAnswers : setAnswerKey;

    setFunc(prev => {
      const newAnswers = { ...prev };
      // Toggle off if already selected
      if (newAnswers[questionNumber] === option) {
        delete newAnswers[questionNumber];
      } else {
        newAnswers[questionNumber] = option;
      }
      return newAnswers;
    });
  };

  const handleSaveProgress = async () => {
    setSaving(true);
    const updatedTest = {
      ...test,
      answers,
      answerKey
    };
    await saveTest(updatedTest);
    setTest(updatedTest);

    // Tiny delay to show saving animation
    setTimeout(() => setSaving(false), 500);
  };

  const handleEvaluate = async () => {
    // Switch to evaluation mode if we haven't entered key yet
    if (mode === 'solve') {
      if (window.confirm('Ready to enter the Answer Key? Your current answers will be saved.')) {
        await handleSaveProgress();
        setMode('evaluate');
      }
      return;
    }

    // Process evaluation
    if (mode === 'evaluate') {
      if (window.confirm('Submit Answer Key and calculate score?')) {
        let score = 0;
        for (let i = 1; i <= test.totalQuestions; i++) {
          if (answers[i] && answerKey[i] && answers[i] === answerKey[i]) {
            score += 1;
          }
        }

        const updatedTest = {
          ...test,
          answers,
          answerKey,
          isEvaluated: true,
          score
        };

        await saveTest(updatedTest);
        setTest(updatedTest);
        setMode('results');
      }
    }
  };

  const handleBackToHome = async () => {
    if (mode !== 'results') {
      await handleSaveProgress();
    }
    onNavigate('home');
  };

  if (loading || !test) {
    return <div className="flex h-full items-center justify-center text-slate-500 animate-pulse">Loading sheet...</div>;
  }

  // Calculate stats for results
  const attemptedCount = Object.keys(answers).length;
  const correctCount = test.score || 0;
  const incorrectCount = attemptedCount - correctCount;
  const unattemptedCount = test.totalQuestions - attemptedCount;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-inner border border-slate-100 overflow-hidden relative">

      {/* Sticky Header */}
      <div className="bg-white border-b border-slate-100 p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBackToHome}
            className="text-slate-400 hover:text-slate-700 transition-colors p-2 -ml-2 rounded-full hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-slate-800 line-clamp-1">{test.title}</h2>
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
              <span className={cn(
                "px-2 py-0.5 rounded-full",
                mode === 'solve' ? "bg-blue-100 text-blue-700" :
                mode === 'evaluate' ? "bg-amber-100 text-amber-700" :
                "bg-purple-100 text-purple-700"
              )}>
                {mode === 'solve' ? 'Solving' : mode === 'evaluate' ? 'Entering Answer Key' : 'Results'}
              </span>
              <span>•</span>
              <span>{test.totalQuestions} Qs</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {mode !== 'results' && (
            <button
              onClick={handleSaveProgress}
              disabled={saving}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors disabled:opacity-50"
            >
              <Save size={16} />
              <span className="hidden sm:inline">{saving ? 'Saving...' : 'Save'}</span>
            </button>
          )}

          {mode !== 'results' && (
            <button
              onClick={handleEvaluate}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-sm text-white shadow-md transition-all hover:scale-105 active:scale-95",
                mode === 'solve' ? "bg-gradient-to-r from-amber-500 to-orange-500 shadow-orange-500/30" : "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/30"
              )}
            >
              <CheckCircle2 size={16} />
              <span>{mode === 'solve' ? 'Check Answers' : 'Finish Evaluation'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Summary Bar */}
      {mode === 'results' && (
        <div className="bg-slate-50 border-b border-slate-200 p-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
            <div className="text-3xl font-black text-purple-600">{correctCount}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Score</div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
            <div className="text-2xl font-bold text-emerald-500">{correctCount}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Correct</div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
            <div className="text-2xl font-bold text-red-500">{incorrectCount}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Incorrect</div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
            <div className="text-2xl font-bold text-slate-400">{unattemptedCount}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Skipped</div>
          </div>
        </div>
      )}

      {/* OMR Grid Area */}
      <div className="flex-grow overflow-y-auto p-4 sm:p-6 bg-slate-50/50">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-3">
          {Array.from({ length: test.totalQuestions }).map((_, i) => {
            const qNum = i + 1;
            const userAnswer = answers[qNum];
            const correctAnswer = answerKey[qNum];

            // Logic for bubble colors
            const getBubbleClass = (opt) => {
              const isSelectedByUser = userAnswer === opt;
              const isCorrectAnswer = correctAnswer === opt;

              if (mode === 'results') {
                if (isCorrectAnswer && isSelectedByUser) return "bg-emerald-500 border-emerald-600 text-white shadow-emerald-500/40 shadow-inner scale-110";
                if (isCorrectAnswer && !isSelectedByUser) return "bg-emerald-100 border-emerald-500 text-emerald-700 ring-2 ring-emerald-400"; // Missed correct answer
                if (!isCorrectAnswer && isSelectedByUser) return "bg-red-500 border-red-600 text-white shadow-red-500/40 shadow-inner"; // Wrong answer
                return "bg-white border-slate-200 text-slate-300 opacity-50"; // Irrelevant bubble
              }

              if (mode === 'evaluate') {
                 if (isCorrectAnswer) return "bg-amber-500 border-amber-600 text-white shadow-amber-500/40 shadow-inner scale-110";
                 return "bg-white border-slate-300 text-slate-400 hover:border-amber-400 hover:bg-amber-50 cursor-pointer";
              }

              // Solve mode
              if (isSelectedByUser) return "bg-slate-800 border-slate-900 text-white shadow-inner scale-110";
              return "bg-white border-slate-300 text-slate-500 hover:border-slate-500 hover:bg-slate-100 cursor-pointer transition-all";
            };

            return (
              <div
                key={qNum}
                className={cn(
                  "flex items-center gap-3 p-1.5 rounded-lg transition-colors",
                  mode === 'results' && userAnswer && userAnswer !== correctAnswer ? "bg-red-50/50" : "hover:bg-white"
                )}
              >
                <span className="w-8 text-right font-bold text-slate-500 text-sm">
                  {qNum}.
                </span>
                <div className="flex gap-2">
                  {OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => handleOptionClick(qNum, opt)}
                      disabled={mode === 'results'}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 font-bold text-xs flex items-center justify-center transition-all",
                        getBubbleClass(opt)
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {/* Result Indicator Icon */}
                {mode === 'results' && (
                  <div className="w-6 flex items-center justify-center ml-1">
                    {userAnswer ? (
                      userAnswer === correctAnswer ?
                        <CheckCircle2 size={16} className="text-emerald-500" /> :
                        <XCircle size={16} className="text-red-500" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
