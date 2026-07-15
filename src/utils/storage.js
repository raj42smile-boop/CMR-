import localforage from 'localforage';

// Initialize instances for different types of data
export const store = localforage.createInstance({
  name: 'loveRoadMap'
});

export const EVENTS_KEY = 'events';
export const START_DATE_KEY = 'startDate';
export const ALARMS_KEY = 'alarms';

export const saveEvents = async (events) => {
  try {
    await store.setItem(EVENTS_KEY, events);
  } catch (err) {
    console.error('Error saving events', err);
  }
};

export const loadEvents = async () => {
  try {
    const events = await store.getItem(EVENTS_KEY);
    return events || [];
  } catch (err) {
    console.error('Error loading events', err);
    return [];
  }
};

export const saveStartDate = async (dateStr) => {
  try {
    await store.setItem(START_DATE_KEY, dateStr);
  } catch (err) {
    console.error('Error saving start date', err);
  }
};

export const loadStartDate = async () => {
  try {
    return await store.getItem(START_DATE_KEY);
  } catch (err) {
    console.error('Error loading start date', err);
    return null;
  }
};

export const imageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};
