import React, { useState } from 'react';
import TestHistory from './components/TestHistory';
import CreateTest from './components/CreateTest';
import OmrSheet from './components/OmrSheet';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'create', 'sheet'
  const [activeTestId, setActiveTestId] = useState(null);

  const navigateTo = (view, testId = null) => {
    setActiveTestId(testId);
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-slate-800 font-sans p-4 sm:p-8">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl overflow-hidden min-h-[80vh] flex flex-col">
        <header className="bg-white/50 border-b border-white/20 p-6 text-center shadow-sm">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 drop-shadow-sm">
            Mock Test Master
          </h1>
          <p className="text-slate-600 mt-1 font-medium text-sm sm:text-base">Unlimited OMR Sheets for Your Studies</p>
        </header>

        <main className="flex-grow p-6 relative">
          <AnimatePresence mode="wait">
            {currentView === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <TestHistory onNavigate={navigateTo} />
              </motion.div>
            )}

            {currentView === 'create' && (
              <motion.div
                key="create"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="h-full flex items-center justify-center"
              >
                <CreateTest onNavigate={navigateTo} />
              </motion.div>
            )}

            {currentView === 'sheet' && (
              <motion.div
                key="sheet"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <OmrSheet testId={activeTestId} onNavigate={navigateTo} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
