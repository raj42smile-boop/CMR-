import { useState, useEffect } from 'react';
import localforage from 'localforage';

export function useMemories() {
  const [memories, setMemories] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [alarms, setAlarms] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const storedMemories = await localforage.getItem('love_memories');
        if (storedMemories) setMemories(storedMemories);

        const storedStartDate = await localforage.getItem('love_start_date');
        if (storedStartDate) setStartDate(new Date(storedStartDate));

        const storedAlarms = await localforage.getItem('love_alarms');
        if (storedAlarms) setAlarms(storedAlarms);
      } catch (error) {
        console.error("Failed to load data from localforage:", error);
      } finally {
        setIsLoaded(true);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localforage.setItem('love_memories', memories);
    }
  }, [memories, isLoaded]);

  useEffect(() => {
    if (isLoaded && startDate) {
      localforage.setItem('love_start_date', startDate.toISOString());
    }
  }, [startDate, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localforage.setItem('love_alarms', alarms);
    }
  }, [alarms, isLoaded]);

  // Check Alarms
  useEffect(() => {
    if (!isLoaded || alarms.length === 0) return;

    const checkAlarms = () => {
      const now = new Date();
      alarms.forEach(alarm => {
        const alarmTime = new Date(alarm.date);

        // Simple check: if the alarm is today and hasn't been "acknowledged" (we'd need more complex state for robust acknowledging, keeping it simple for now)
        // Let's just check if it's the exact same day for a rough "anniversary" or event reminder
        if (
          alarmTime.getDate() === now.getDate() &&
          alarmTime.getMonth() === now.getMonth() &&
          alarmTime.getFullYear() === now.getFullYear()
        ) {
          // In a real app, you'd use Service Workers for background notifications
          // Here we just use the browser API if permission is granted
          if ("Notification" in window) {
            if (Notification.permission === "granted") {
              // Simple check to not spam constantly if they keep the app open all day
              // We could store 'lastNotified' in state/localforage, but keeping it basic
              new Notification("Special Day Reminder!", { body: alarm.title });
            } else if (Notification.permission !== "denied") {
              Notification.requestPermission();
            }
          }
        }
      });
    };

    // Check once on mount/load
    checkAlarms();

    // And set an interval just in case they leave it open
    const interval = setInterval(checkAlarms, 1000 * 60 * 60); // Check every hour
    return () => clearInterval(interval);

  }, [alarms, isLoaded]);

  const addMemory = (memory) => {
    setMemories(prev => {
      const newMemories = [...prev, memory];
      // Sort by date descending
      return newMemories.sort((a, b) => new Date(b.date) - new Date(a.date));
    });
  };

  const deleteMemory = (id) => {
    setMemories(prev => prev.filter(m => m.id !== id));
  };

  const addAlarm = (alarm) => {
    setAlarms(prev => [...prev, alarm]);
  };

  const deleteAlarm = (id) => {
    setAlarms(prev => prev.filter(a => a.id !== id));
  };

  return {
    memories,
    addMemory,
    deleteMemory,
    startDate,
    setStartDate,
    alarms,
    addAlarm,
    deleteAlarm
  };
}
