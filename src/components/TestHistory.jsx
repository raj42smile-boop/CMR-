import React, { useState, useEffect } from 'react';
import { getTests, deleteTest } from '../services/storage';
import { PlusCircle, FileText, Trash2, Clock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function TestHistory({ onNavigate }) {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    setLoading(true);
    const loadedTests = await getTests();
    setTests(loadedTests || []);
    setLoading(false);
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this test?')) {
      await deleteTest(id);
      loadTests();
    }
  };

  if (loading) {
    return <div className="text-center p-10 text-slate-500 animate-pulse">Loading tests...</div>;
  }

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-700">Your Tests</h2>
        <button
          onClick={() => onNavigate('create')}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-purple-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <PlusCircle size={20} />
          <span>New OMR</span>
        </button>
      </div>

      {tests.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-slate-400 p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <FileText size={64} className="mb-4 text-slate-300" />
          <p className="text-lg font-medium text-slate-500">No tests created yet.</p>
          <p className="text-sm mt-1">Click "New OMR" to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pb-4">
          {tests.map(test => (
            <div
              key={test.id}
              onClick={() => onNavigate('sheet', test.id)}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 transform origin-left transition-transform group-hover:scale-x-150"></div>

              <div className="pl-3">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{test.title}</h3>
                  <button
                    onClick={(e) => handleDelete(test.id, e)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-1"
                    title="Delete Test"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-emerald-500" />
                    <span>{test.totalQuestions} Questions</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-400" />
                    <span>
                      {test.createdAt ? format(new Date(test.createdAt), 'MMM d, yyyy • h:mm a') : 'Unknown date'}
                    </span>
                  </div>

                  {test.isEvaluated && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center font-semibold">
                      <span className="text-slate-600">Score:</span>
                      <span className="text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                        {test.score} / {test.totalQuestions}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
