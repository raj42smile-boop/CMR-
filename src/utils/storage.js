import localforage from 'localforage';

localforage.config({
  name: 'LoveRoadMap',
  version: 1.0,
  storeName: 'love_events',
  description: 'Stores events for Love Road Map'
});

export const getEvents = async () => {
  try {
    const events = await localforage.getItem('events');
    return events || [];
  } catch (err) {
    console.error('Error getting events:', err);
    return [];
  }
};

export const saveEvent = async (event) => {
  try {
    const events = await getEvents();
    // Use ISO string for dates to avoid serialization issues
    const newEvents = [...events, event];
    // Sort events by date ascending
    newEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    await localforage.setItem('events', newEvents);
    return newEvents;
  } catch (err) {
    console.error('Error saving event:', err);
    return null;
  }
};

export const deleteEvent = async (id) => {
  try {
    const events = await getEvents();
    const newEvents = events.filter(e => e.id !== id);
    await localforage.setItem('events', newEvents);
    return newEvents;
  } catch (err) {
    console.error('Error deleting event:', err);
    return null;
  }
};

export const getSettings = async () => {
  try {
    const settings = await localforage.getItem('settings');
    return settings || { relationshipStartDate: null };
  } catch (err) {
    console.error('Error getting settings:', err);
    return { relationshipStartDate: null };
  }
};

export const saveSettings = async (settings) => {
  try {
    await localforage.setItem('settings', settings);
    return settings;
  } catch (err) {
    console.error('Error saving settings:', err);
    return null;
  }
};

// Handle file to base64 conversion for storing images offline
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};
