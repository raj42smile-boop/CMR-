import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { Bell, Calendar, Plus, Trash2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RelationshipTimer({ startDate, setStartDate, alarms, addAlarm, deleteAlarm }) {
  const [now, setNow] = useState(new Date());
  const [isEditingStart, setIsEditingStart] = useState(!startDate);
  const [newStartDate, setNewStartDate] = useState('');

  const [showAlarmForm, setShowAlarmForm] = useState(false);
  const [alarmTitle, setAlarmTitle] = useState('');
  const [alarmDate, setAlarmDate] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSetStart = (e) => {
    e.preventDefault();
    if (newStartDate) {
      setStartDate(new Date(newStartDate));
      setIsEditingStart(false);
    }
  };

  const handleAddAlarm = (e) => {
    e.preventDefault();
    if (alarmTitle && alarmDate) {
      addAlarm({
        id: Date.now().toString(),
        title: alarmTitle,
        date: alarmDate,
      });
      setAlarmTitle('');
      setAlarmDate('');
      setShowAlarmForm(false);
    }
  };

  const renderTimer = () => {
    if (!startDate) return null;

    const days = differenceInDays(now, startDate);
    const hours = differenceInHours(now, startDate) % 24;
    const minutes = differenceInMinutes(now, startDate) % 60;
    const seconds = differenceInSeconds(now, startDate) % 60;

    const timeBlocks = [
      { label: 'Days', value: days },
      { label: 'Hours', value: hours },
      { label: 'Minutes', value: minutes },
      { label: 'Seconds', value: seconds },
    ];

    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
        {timeBlocks.map((block, idx) => (
          <motion.div
            key={block.label}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-4 rounded-2xl shadow-md border border-love-primary/20 text-center flex flex-col items-center justify-center"
          >
            <span className="text-3xl sm:text-4xl font-bold text-love-secondary font-mono">{block.value}</span>
            <span className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider font-semibold mt-1">{block.label}</span>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* Timer Section */}
      <section className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-white">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-serif text-gray-800 flex items-center">
            <Clock className="mr-2 text-love-primary" /> Time Together
          </h2>
          {startDate && !isEditingStart && (
            <button
              onClick={() => setIsEditingStart(true)}
              className="text-sm text-love-primary hover:underline"
            >
              Edit Start Date
            </button>
          )}
        </div>

        {isEditingStart ? (
          <form onSubmit={handleSetStart} className="flex flex-col sm:flex-row gap-3">
            <input
              type="date"
              required
              value={newStartDate}
              onChange={(e) => setNewStartDate(e.target.value)}
              className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-love-primary focus:border-love-primary outline-none"
            />
            <button type="submit" className="bg-love-secondary text-white px-6 py-3 rounded-xl hover:bg-love-primary transition-colors font-medium">
              Start Journey
            </button>
          </form>
        ) : (
          renderTimer()
        )}
      </section>

      {/* Alarms Section */}
      <section className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-serif text-gray-800 flex items-center">
            <Bell className="mr-2 text-love-primary" /> Special Dates
          </h2>
          <button
            onClick={() => setShowAlarmForm(!showAlarmForm)}
            className="p-2 bg-love-light text-love-secondary rounded-full hover:bg-love-primary hover:text-white transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {showAlarmForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mb-6 p-4 border-2 border-dashed border-love-primary/30 rounded-2xl space-y-4 overflow-hidden"
            onSubmit={handleAddAlarm}
          >
            <div>
              <input
                type="text"
                required
                placeholder="What are we celebrating?"
                value={alarmTitle}
                onChange={(e) => setAlarmTitle(e.target.value)}
                className="w-full p-2 border-b border-gray-300 bg-transparent focus:border-love-primary outline-none"
              />
            </div>
            <div className="flex gap-3">
              <input
                type="date"
                required
                value={alarmDate}
                onChange={(e) => setAlarmDate(e.target.value)}
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-love-primary outline-none"
              />
              <button type="submit" className="bg-love-secondary text-white px-4 py-2 rounded-lg hover:bg-love-primary">
                Save
              </button>
            </div>
          </motion.form>
        )}

        <div className="space-y-3">
          {alarms.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No special dates added yet.</p>
          ) : (
            alarms.map(alarm => (
              <div key={alarm.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-love-primary mr-3" />
                  <div>
                    <h4 className="font-medium text-gray-800">{alarm.title}</h4>
                    <p className="text-xs text-gray-500">{new Date(alarm.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteAlarm(alarm.id)}
                  className="text-gray-400 hover:text-red-500 p-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
