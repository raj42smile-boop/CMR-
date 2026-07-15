import { useState } from 'react';
import { X, Image as ImageIcon, Camera } from 'lucide-react';
import { imageToBase64 } from '../utils/storage';
import { motion } from 'framer-motion';

export default function AddEvent({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    photo: null,
    hasAlarm: false,
    alarmTime: ''
  });
  const [preview, setPreview] = useState(null);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await imageToBase64(file);
        setPreview(base64);
        setFormData({ ...formData, photo: base64 });
      } catch (err) {
        console.error('Error processing image', err);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date) {
      alert("Please enter at least a title and date.");
      return;
    }

    onAdd({
      ...formData,
      id: Date.now().toString()
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl w-full max-w-md my-auto shadow-2xl overflow-hidden"
      >
        <div className="bg-love text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-romantic">Add Special Moment</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Photo Upload */}
          <div className="relative border-2 border-dashed border-love-light rounded-2xl p-4 text-center hover:bg-love-light/10 transition group cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            {preview ? (
              <img src={preview} alt="Preview" className="mx-auto max-h-40 rounded-xl object-cover" />
            ) : (
              <div className="py-4">
                <ImageIcon className="w-10 h-10 mx-auto text-love-light mb-2 group-hover:text-love transition" />
                <p className="text-sm text-slate-500 font-medium">Tap to upload a photo</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Title</label>
            <input
              type="text"
              required
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-love outline-none transition"
              placeholder="e.g. Our First Date"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                required
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-love outline-none transition"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Time (optional)</label>
              <input
                type="time"
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-love outline-none transition"
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Location</label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-love outline-none transition"
              placeholder="e.g. Central Park"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Story / Description</label>
            <textarea
              className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-love outline-none transition min-h-[100px]"
              placeholder="Write something about this moment..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
            <label className="flex items-center gap-3 cursor-pointer mb-3">
              <input
                type="checkbox"
                className="w-5 h-5 accent-love"
                checked={formData.hasAlarm}
                onChange={e => setFormData({...formData, hasAlarm: e.target.checked})}
              />
              <span className="font-semibold text-amber-900">Set a Reminder / Alarm</span>
            </label>

            {formData.hasAlarm && (
              <div className="pl-8 animate-in fade-in slide-in-from-top-2">
                <input
                  type="datetime-local"
                  required={formData.hasAlarm}
                  className="w-full p-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none transition bg-white"
                  value={formData.alarmTime}
                  onChange={e => setFormData({...formData, alarmTime: e.target.value})}
                />
                <p className="text-xs text-amber-700 mt-2">
                  We'll send you a notification at this time.
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-love hover:bg-love-dark text-white font-bold py-4 rounded-xl transition shadow-md hover:shadow-lg mt-4"
          >
            Save Moment
          </button>
        </form>
      </motion.div>
    </div>
  );
}
