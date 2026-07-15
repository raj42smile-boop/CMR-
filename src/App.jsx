import React, { useState, useEffect } from 'react';
import { Plus, Heart, Settings as SettingsIcon } from 'lucide-react';
import Timeline from './components/Timeline';
import Notifications from './components/Notifications';
import AddEventModal from './components/AddEventModal';
import Counter from './components/Counter';
import { getEvents, saveEvent, deleteEvent, getSettings, saveSettings } from './utils/storage';

function App() {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [settings, setSettings] = useState({ relationshipStartDate: null });
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const storedEvents = await getEvents();
      setEvents(storedEvents);

      const storedSettings = await getSettings();
      setSettings(storedSettings);

      if (!storedSettings.relationshipStartDate) {
        setShowSettings(true);
      }
    };

    loadData();
  }, []);

  const handleAddEvent = async (newEvent) => {
    const updatedEvents = await saveEvent(newEvent);
    if (updatedEvents) {
      setEvents(updatedEvents);
      setIsModalOpen(false);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this memory?')) {
      const updatedEvents = await deleteEvent(id);
      if (updatedEvents) {
        setEvents(updatedEvents);
      }
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const date = e.target.startDate.value;
    const newSettings = { ...settings, relationshipStartDate: date };
    await saveSettings(newSettings);
    setSettings(newSettings);
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-love-50 pb-24 relative overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-96 h-96 bg-love-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-96 h-96 bg-love-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-love-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-love-500 fill-love-500" />
            <h1 className="text-2xl font-cursive text-love-600 font-bold tracking-wider">Our Love Map</h1>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="p-2 text-love-600 hover:bg-love-100 rounded-full transition-colors"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <Notifications />
      <main className="max-w-4xl mx-auto px-4 pt-8 md:pt-12 relative z-10">
        {/* Time Together Counter */}
        {settings.relationshipStartDate && (
          <div className="mb-12">
            <Counter startDate={settings.relationshipStartDate} />
          </div>
        )}

        {/* Timeline */}
        <Timeline events={events} onDelete={handleDeleteEvent} />
      </main>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-love-600 to-love-400 text-white rounded-full shadow-lg shadow-love-300 flex items-center justify-center hover:scale-110 transition-transform z-40"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modals */}
      <AddEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddEvent}
      />

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
            <h2 className="text-2xl font-cursive text-love-700 mb-4">When did our story begin?</h2>
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  required
                  defaultValue={settings.relationshipStartDate || ''}
                  className="w-full px-4 py-2 border border-love-200 rounded-lg focus:ring-2 focus:ring-love-400 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-love-500 text-white rounded-lg hover:bg-love-600 font-medium transition-colors"
              >
                Save Start Date
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
