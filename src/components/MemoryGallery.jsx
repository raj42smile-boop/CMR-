import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Image as ImageIcon } from 'lucide-react';
import { format } from 'date-fns';

export default function MemoryGallery({ memories, deleteMemory }) {
  if (!memories || memories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <ImageIcon className="w-16 h-16 mb-4 text-love-primary/40" />
        <p className="text-lg">No memories yet.</p>
        <p className="text-sm">Start your roadmap by adding your first special moment!</p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto py-8">
      {/* The Roadmap Line */}
      <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-love-primary/30 transform sm:-translate-x-1/2 z-0"></div>

      <div className="space-y-12">
        {memories.map((memory, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`relative z-10 flex flex-col sm:flex-row items-center ${isEven ? 'sm:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 sm:left-1/2 w-4 h-4 bg-love-secondary rounded-full border-4 border-white shadow-md transform -translate-x-[6px] sm:-translate-x-1/2 mt-4 sm:mt-0 z-20"></div>

              {/* Content Card */}
              <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg border border-love-light hover:shadow-xl transition-shadow group">
                  <div className={`flex items-center justify-between mb-2 ${isEven ? 'sm:flex-row-reverse' : ''}`}>
                    <h3 className="text-xl font-bold text-gray-800">{memory.title}</h3>
                    <button
                      onClick={() => deleteMemory(memory.id)}
                      className="text-gray-400 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-1"
                      title="Delete memory"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-love-primary mb-3">
                    {format(new Date(memory.date), 'MMMM do, yyyy')}
                  </p>

                  {memory.photo && (
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        src={memory.photo}
                        alt={memory.title}
                        className="w-full h-48 sm:h-64 object-cover"
                      />
                    </div>
                  )}

                  {memory.description && (
                    <p className="text-gray-600 italic whitespace-pre-wrap">"{memory.description}"</p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
