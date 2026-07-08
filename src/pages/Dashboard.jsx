import React from 'react';
import { BookOpen, HelpCircle, Layout, CheckCircle, Search, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ chapters, progress, onSelectChapter, onSelectRevision, onSelectActivities }) => {
  return (
    <div className="py-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-4xl font-black mb-2 tracking-tight">Study Center</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Master CMR 2017 with interactive modules.</p>
      </motion.div>

      {/* Quick Access Section */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <button
          onClick={onSelectRevision}
          className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-3xl text-white shadow-xl shadow-primary-500/20 flex flex-col items-center gap-3 transition-transform active:scale-95"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <Search size={28} />
          </div>
          <span className="font-bold text-lg">Revision</span>
        </button>
        <button
          onClick={onSelectActivities}
          className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-3xl text-white shadow-xl shadow-orange-500/20 flex flex-col items-center gap-3 transition-transform active:scale-95"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <Zap size={28} />
          </div>
          <span className="font-bold text-lg">Activities</span>
        </button>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <Star className="text-amber-500 fill-amber-500" size={20} />
        <h3 className="text-xl font-bold uppercase tracking-widest text-gray-400">Chapters</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {chapters.map((chapter, index) => {
          const chapterProgress = progress[chapter.id] || {};
          const completedCount = Object.values(chapterProgress).filter(Boolean).length;
          const totalTasks = 3;

          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform">
                <BookOpen size={80} />
              </div>

              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-2xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                  <BookOpen size={24} />
                </div>
                {completedCount === totalTasks && (
                  <div className="bg-green-100 dark:bg-green-900/30 text-green-600 px-3 py-1 rounded-full flex items-center gap-1 text-xs font-black uppercase">
                    <CheckCircle size={14} /> Completed
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold mb-4 group-hover:text-primary-600 transition-colors relative z-10 leading-tight">
                {chapter.title}
              </h3>

              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-400 relative z-10">
                <span className={chapterProgress.notes ? 'text-green-500' : ''}>Notes</span>
                <span className={chapterProgress.flashcards ? 'text-green-500' : ''}>Flashcards</span>
                <span className={chapterProgress.quiz ? 'text-green-500' : ''}>Quiz</span>
              </div>

              <div className="mt-6 w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden relative z-10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / totalTasks) * 100}%` }}
                  className="bg-primary-600 h-full rounded-full"
                ></motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
