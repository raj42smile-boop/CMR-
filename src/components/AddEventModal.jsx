import React, { useState } from 'react';
import { X, Image as ImageIcon, Calendar, Clock, Heart } from 'lucide-react';
import { fileToBase64 } from '../utils/storage';
import { motion } from 'framer-motion';

const AddEventModal = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [setAlarm, setSetAlarm] = useState(false);

  if (!isOpen) return null;

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setImage(base64);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !date) return;

    const newEvent = {
      id: Date.now().toString(),
      title,
      date,
      time,
      description,
      image,
      hasAlarm: setAlarm,
      createdAt: new Date().toISOString()
    };

    onSave(newEvent);

    // Reset form
    setTitle('');
    setDate('');
    setTime('');
    setDescription('');
    setImage(null);
    setImagePreview(null);
    setSetAlarm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
      >
        <div className="p-4 border-b border-love-100 flex justify-between items-center bg-love-50">
          <h2 className="text-2xl font-cursive text-love-700 flex items-center gap-2">
            <Heart className="w-5 h-5 fill-love-500 text-love-500" />
            Add Special Memory
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-love-200 rounded-full transition-colors text-love-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Image Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Photo</label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-love-300 border-dashed rounded-xl cursor-pointer bg-love-50/50 hover:bg-love-100 transition-colors relative overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <ImageIcon className="w-8 h-8 text-love-400 mb-2" />
                    <p className="text-sm text-love-600 font-medium">Click to upload photo</p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Memory Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., First Date, Anniversary..."
              className="w-full px-4 py-2 border border-love-200 rounded-lg focus:ring-2 focus:ring-love-400 focus:border-love-400 outline-none transition-all"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 flex items-center gap-1">
                <Calendar className="w-4 h-4 text-love-500" /> Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-love-200 rounded-lg focus:ring-2 focus:ring-love-400 focus:border-love-400 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 flex items-center gap-1">
                <Clock className="w-4 h-4 text-love-500" /> Time (Optional)
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-2 border border-love-200 rounded-lg focus:ring-2 focus:ring-love-400 focus:border-love-400 outline-none transition-all"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">How did you feel?</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a sweet note about this day..."
              rows="3"
              className="w-full px-4 py-2 border border-love-200 rounded-lg focus:ring-2 focus:ring-love-400 focus:border-love-400 outline-none transition-all resize-none"
            />
          </div>

          {/* Alarm Setting */}
          <div className="flex items-center gap-3 p-3 bg-love-50 rounded-lg border border-love-100">
            <input
              type="checkbox"
              id="alarm"
              checked={setAlarm}
              onChange={(e) => setSetAlarm(e.target.checked)}
              className="w-5 h-5 text-love-600 rounded border-love-300 focus:ring-love-500"
            />
            <label htmlFor="alarm" className="text-sm font-medium text-love-900 cursor-pointer">
              Set yearly reminder for this event
            </label>
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-love-500 text-white rounded-lg hover:bg-love-600 font-medium shadow-md shadow-love-200 transition-colors"
            >
              Save Memory
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddEventModal;
