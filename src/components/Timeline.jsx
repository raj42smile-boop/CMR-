import { format } from 'date-fns';
import { MapPin, Calendar, Clock, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Timeline({ events }) {
  if (!events || events.length === 0) {
    return (
      <div className="text-center p-8 bg-white/50 rounded-2xl border border-dashed border-love/30">
        <p className="text-slate-500 font-medium">Your road map is empty. Add your first special moment!</p>
      </div>
    );
  }

  return (
    <div className="relative pl-4 md:pl-8 py-4">
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-love-light"></div>

      <div className="space-y-8">
        {events.map((event, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={event.id}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-5px] md:left-[-5px] top-6 w-3 h-3 bg-love rounded-full shadow-[0_0_0_4px_#ffe4e6]"></div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-slate-800">{event.title}</h3>
                {event.hasAlarm && <Bell className="w-4 h-4 text-amber-500" />}
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-slate-500 mb-4">
                <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                  <Calendar className="w-4 h-4" />
                  <span>{format(new Date(event.date), 'MMM d, yyyy')}</span>
                </div>
                {event.time && (
                  <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                )}
                {event.location && (
                  <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                )}
              </div>

              {event.photo && (
                <div className="rounded-xl overflow-hidden mb-4 border-4 border-love-light/50">
                  <img src={event.photo} alt={event.title} className="w-full h-auto object-cover max-h-[400px]" />
                </div>
              )}

              {event.description && (
                <p className="text-slate-600 leading-relaxed bg-love-light/20 p-3 rounded-lg border-l-2 border-love">
                  {event.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
