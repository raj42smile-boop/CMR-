import React from 'react';
import { BookOpen, HelpCircle, Layout, CheckCircle } from 'lucide-react';

const Dashboard = ({ chapters, progress, onSelectChapter }) => {
  return (
    <div className="py-6">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold mb-2">My Learning Path</h2>
        <p className="text-gray-600 dark:text-gray-400">Master the Coal Mines Regulations 2017 step by step.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chapters.map((chapter) => {
          const chapterProgress = progress[chapter.id] || {};
          const completedCount = Object.values(chapterProgress).filter(Boolean).length;
          const totalTasks = 3; // Notes, Flashcards, Quiz

          return (
            <div
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <BookOpen size={24} />
                </div>
                {completedCount === totalTasks && (
                  <div className="text-green-500 flex items-center gap-1 text-sm font-medium">
                    <CheckCircle size={16} /> Completed
                  </div>
                )}
              </div>

              <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors">{chapter.title}</h3>

              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Layout size={14} className={chapterProgress.notes ? 'text-green-500' : ''} /> Notes
                </div>
                <div className="flex items-center gap-1">
                  <Layout size={14} className={chapterProgress.flashcards ? 'text-green-500' : ''} /> Flashcards
                </div>
                <div className="flex items-center gap-1">
                  <HelpCircle size={14} className={chapterProgress.quiz ? 'text-green-500' : ''} /> Quiz
                </div>
              </div>

              <div className="mt-4 w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary-600 h-full rounded-full"
                  style={{ width: `${(completedCount / totalTasks) * 100}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
