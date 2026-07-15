import React, { useEffect, useState } from 'react';
import { getEvents } from '../utils/storage';
import { parseISO } from 'date-fns';
import { Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const checkAlarms = async () => {
      const events = await getEvents();
      const today = new Date();

      const activeNotifications = events.filter(event => {
        if (!event.hasAlarm) return false;

        try {
          const eventDate = parseISO(event.date);
          // Simple month/day comparison
          const isSameMonth = today.getMonth() === eventDate.getMonth();
          const isSameDayOfMonth = today.getDate() === eventDate.getDate();
          const isDifferentYear = today.getFullYear() !== eventDate.getFullYear();

          return isSameMonth && isSameDayOfMonth && isDifferentYear;
        } catch (e) {
          return false;
        }
      });

      if (activeNotifications.length > 0) {
        setNotifications(activeNotifications);

        // Try browser notifications if supported
        if ('Notification' in window) {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              activeNotifications.forEach(event => {
                new Notification('Special Day Reminder!', {
                  body: `Today is the anniversary of: ${event.title}`,
                  icon: '/favicon.svg'
                });
              });
            }
          });
        }
      }
    };

    checkAlarms();
    // Check once a day
    const interval = setInterval(checkAlarms, 1000 * 60 * 60 * 24);
    return () => clearInterval(interval);
  }, []);

  const dismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-3 max-w-sm">
      <AnimatePresence>
        {notifications.map(notification => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-xl border border-love-100 p-4 flex gap-3 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-love-500"></div>

            <div className="flex-shrink-0 bg-love-50 w-10 h-10 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-love-500" />
            </div>

            <div className="flex-1 pr-6">
              <h4 className="font-bold text-gray-800 text-sm">Anniversary Today!</h4>
              <p className="text-gray-600 text-sm mt-0.5">
                It's time to celebrate <span className="font-semibold text-love-600">{notification.title}</span>!
              </p>
              {notification.image && (
                <img
                  src={notification.image}
                  alt="Memory"
                  className="mt-2 w-full h-24 object-cover rounded-lg border border-love-100"
                />
              )}
            </div>

            <button
              onClick={() => dismiss(notification.id)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Notifications;
