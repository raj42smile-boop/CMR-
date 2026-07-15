import React, { useState } from 'react';
import { Heart, Clock, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { useMemories } from './hooks/useMemories';
import AddMemoryForm from './components/AddMemoryForm';
import MemoryGallery from './components/MemoryGallery';
import RelationshipTimer from './components/RelationshipTimer';

function App() {
  const [activeTab, setActiveTab] = useState('timer');
  const { memories, addMemory, startDate, setStartDate, alarms, addAlarm, deleteAlarm, deleteMemory } = useMemories();

  return (
    <div className="min-h-screen bg-love-light text-love-dark font-sans flex flex-col items-center p-4 sm:p-8">

      {/* Header */}
      <header className="mb-8 text-center mt-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="inline-block"
        >
          <Heart className="w-16 h-16 text-love-primary mx-auto mb-2 drop-shadow-md" fill="currentColor" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-cursive font-bold text-love-secondary drop-shadow-sm">
          Our Love Journey
        </h1>
      </header>

      {/* Navigation */}
      <nav className="flex space-x-2 sm:space-x-4 mb-8 bg-white/50 p-2 rounded-full shadow-sm backdrop-blur-sm">
        <button
          onClick={() => setActiveTab('timer')}
          className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 ${activeTab === 'timer' ? 'bg-love-primary text-white shadow-md' : 'hover:bg-white/80'}`}
        >
          <Clock className="w-5 h-5 mr-2" />
          <span className="font-medium hidden sm:inline">Our Time</span>
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 ${activeTab === 'gallery' ? 'bg-love-primary text-white shadow-md' : 'hover:bg-white/80'}`}
        >
          <ImageIcon className="w-5 h-5 mr-2" />
          <span className="font-medium hidden sm:inline">Memories</span>
        </button>
        <button
          onClick={() => setActiveTab('add')}
          className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 ${activeTab === 'add' ? 'bg-love-primary text-white shadow-md' : 'hover:bg-white/80'}`}
        >
          <Heart className="w-5 h-5 mr-2" />
          <span className="font-medium hidden sm:inline">New Memory</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'timer' && (
            <motion.div
              key="timer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <RelationshipTimer startDate={startDate} setStartDate={setStartDate} alarms={alarms} addAlarm={addAlarm} deleteAlarm={deleteAlarm} />
            </motion.div>
          )}

          {activeTab === 'gallery' && (
             <motion.div
             key="gallery"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             transition={{ duration: 0.3 }}
             className="flex-1 flex flex-col"
           >
             <MemoryGallery memories={memories} deleteMemory={deleteMemory} />
           </motion.div>
          )}

          {activeTab === 'add' && (
             <motion.div
             key="add"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             transition={{ duration: 0.3 }}
             className="flex-1 flex flex-col"
           >
             <AddMemoryForm onAdd={(mem) => { addMemory(mem); setActiveTab('gallery'); }} />
           </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
