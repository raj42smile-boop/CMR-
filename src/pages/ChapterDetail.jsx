import React from 'react';
import { BookOpen, HelpCircle, Layout, ChevronRight, CheckCircle } from 'lucide-react';
import Navigation from '../components/Navigation';

const ChapterDetail = ({ chapter, progress, onBack, onSelectMode }) => {
  const modes = [
    { id: 'notes', title: 'Study Notes', icon: BookOpen, color: 'blue', desc: 'Read detailed explanations and key points.' },
    { id: 'flashcards', title: 'Flashcards', icon: Layout, color: 'purple', desc: 'Quickly recall key terms and definitions.' },
    { id: 'quiz', title: 'Quiz Game', icon: HelpCircle, color: 'orange', desc: 'Test your knowledge with multiple choice questions.' }
  ];

  return (
    <div className="py-6">
      <Navigation onBack={onBack} title={chapter.title} />

      <div className="space-y-4">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isCompleted = progress[mode.id];

          return (
            <button
              key={mode.id}
              onClick={() => onSelectMode(mode.id)}
              className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group text-left"
            >
              <div className={`p-4 rounded-2xl bg-${mode.color}-50 dark:bg-${mode.color}-900/20 text-${mode.color}-600 group-hover:scale-110 transition-transform`}>
                <Icon size={32} />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold">{mode.title}</h3>
                  {isCompleted && <CheckCircle size={18} className="text-green-500" />}
                </div>
                <p className="text-gray-500 dark:text-gray-400">{mode.desc}</p>
              </div>

              <ChevronRight size={24} className="text-gray-300 group-hover:text-primary-600 transition-colors" />
            </button>
          );
        })}
      </div>

      {/* Hidden classes for tailwind to pick up dynamic colors */}
      <div className="hidden bg-blue-50 text-blue-600 bg-purple-50 text-purple-600 bg-orange-50 text-orange-600"></div>
    </div>
  );
};

export default ChapterDetail;
