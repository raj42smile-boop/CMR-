import React from 'react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { Heart, Clock, Calendar, Trash2 } from 'lucide-react';

const Timeline = ({ events, onDelete }) => {
  if (!events || events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <div className="w-24 h-24 bg-love-100 rounded-full flex items-center justify-center mb-4">
          <Heart className="w-12 h-12 text-love-300" />
        </div>
        <h3 className="text-xl font-serif text-love-800 mb-2">Your journey awaits</h3>
        <p className="text-gray-500 max-w-sm">Add your first special memory to start building your love road map together.</p>
      </div>
    );
  }

  return (
    <div className="relative py-10 px-4 md:px-8 max-w-4xl mx-auto">
      {/* Central Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-love-200 transform md:-translate-x-1/2"></div>

      <div className="space-y-12">
        {events.map((event, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative flex items-center ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col`}
            >
              {/* Center Dot */}
              <div className="absolute left-4 md:left-1/2 w-6 h-6 bg-love-500 rounded-full border-4 border-white shadow-md transform -translate-x-[10px] md:-translate-x-1/2 z-10 flex items-center justify-center">
                <Heart className="w-3 h-3 text-white fill-white" />
              </div>

              {/* Content Box */}
              <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 text-left md:text-right' : 'md:pl-12 text-left'}`}>
                <div className="bg-white p-5 rounded-2xl shadow-lg border border-love-50 hover:shadow-xl transition-shadow group relative">

                  {/* Delete Button */}
                  <button
                    onClick={() => onDelete(event.id)}
                    className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
                    title="Delete Memory"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className={`flex flex-col gap-2 mb-3 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-love-100 text-love-700 text-sm font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {format(parseISO(event.date), 'MMMM do, yyyy')}
                    </span>
                    {event.time && (
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {event.time}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">{event.title}</h3>

                  {event.image && (
                    <div className="mt-4 mb-4 rounded-xl overflow-hidden bg-love-50 shadow-sm border border-love-100 aspect-video relative">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {event.description && (
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-wrap">
                      "{event.description}"
                    </p>
                  )}

                  {event.hasAlarm && (
                    <div className={`mt-4 flex items-center gap-2 text-xs font-medium text-love-500 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-love-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-love-500"></span>
                      </span>
                      Yearly Reminder Active
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
