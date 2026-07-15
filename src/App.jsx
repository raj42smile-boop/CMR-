import { useState, useEffect } from 'react';
import Header from './components/Header';
import RelationshipTimer from './components/RelationshipTimer';
import Timeline from './components/Timeline';
import AddEvent from './components/AddEvent';
import { loadEvents, loadStartDate, saveStartDate, saveEvents } from './utils/storage';
import { PlusCircle } from 'lucide-react';

function App() {
  const [startDate, setStartDate] = useState(null);
  const [events, setEvents] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }

    async function initData() {
      const storedDate = await loadStartDate();
      if (storedDate) {
        setStartDate(new Date(storedDate));
      }
      const storedEvents = await loadEvents();
      setEvents(storedEvents);
    }
    initData();
  }, []);

  // Alarm manager
  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      events.forEach(event => {
        if (event.hasAlarm && event.alarmTime) {
          const alarmTime = new Date(event.alarmTime);
          // Check if alarm time matches current time (within a minute)
          if (alarmTime.getFullYear() === now.getFullYear() &&
              alarmTime.getMonth() === now.getMonth() &&
              alarmTime.getDate() === now.getDate() &&
              alarmTime.getHours() === now.getHours() &&
              alarmTime.getMinutes() === now.getMinutes()) {

            // Check if we haven't already fired this today (basic dedup logic could go here)
            if (Notification.permission === 'granted') {
              new Notification('Special Day Reminder! ❤️', {
                body: `It's time to remember: ${event.title}`,
                icon: '/favicon.svg'
              });
            } else {
              alert(`Special Day Reminder! ❤️\n\nIt's time to remember: ${event.title}`);
            }
          }
        }
      });
    }, 60000); // Check every minute

    return () => clearInterval(intervalId);
  }, [events]);

  const handleSetStartDate = async (date) => {
    setStartDate(date);
    await saveStartDate(date.toISOString());
  };

  const handleAddEvent = async (newEvent) => {
    const updatedEvents = [...events, newEvent].sort((a, b) => new Date(a.date) - new Date(b.date));
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
    setShowAddModal(false);
  };

  return (
    <div className="pb-24">
      <Header />

      <main className="max-w-2xl mx-auto p-4 space-y-8 mt-6">
        {!startDate ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-love-light text-center">
            <h2 className="text-xl font-semibold mb-4 text-love-dark">When did our story begin?</h2>
            <input
              type="datetime-local"
              className="p-3 border rounded-lg w-full mb-4 focus:ring-2 focus:ring-love outline-none"
              onChange={(e) => {
                if(e.target.value) handleSetStartDate(new Date(e.target.value));
              }}
            />
          </div>
        ) : (
          <RelationshipTimer startDate={startDate} />
        )}

        <Timeline events={events} />
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-6 right-6 bg-love hover:bg-love-dark text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <PlusCircle className="w-8 h-8" />
      </button>

      {showAddModal && (
        <AddEvent
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddEvent}
        />
      )}
    </div>
  );
}

export default App;
