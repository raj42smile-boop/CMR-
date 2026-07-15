import React, { useState, useRef } from 'react';
import { Camera, Calendar, FileText, Upload } from 'lucide-react';

export default function AddMemoryForm({ onAdd }) {
  const [photo, setPhoto] = useState(null);
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !date) return;

    onAdd({
      id: Date.now().toString(),
      title,
      description,
      date,
      photo, // base64 string
    });

    // Reset
    setTitle('');
    setDescription('');
    setDate('');
    setPhoto(null);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-love-light/50 w-full max-w-md mx-auto">
      <h2 className="text-2xl font-serif text-love-secondary mb-6 flex items-center justify-center">
        <Camera className="mr-2" /> Add a Memory
      </h2>

      <div className="space-y-4">
        {/* Photo Upload Area */}
        <div
          className="border-2 border-dashed border-love-primary/40 rounded-xl p-4 text-center cursor-pointer hover:bg-love-light/20 transition-colors relative"
          onClick={() => fileInputRef.current?.click()}
        >
          {photo ? (
             <img src={photo} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
          ) : (
            <div className="py-8 flex flex-col items-center justify-center text-gray-500">
              <Upload className="w-8 h-8 mb-2 text-love-primary" />
              <span>Tap to upload a photo</span>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <div className="relative">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-love-primary focus:border-love-primary outline-none"
              placeholder="E.g., Our First Date"
            />
            <FileText className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <div className="relative">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-love-primary focus:border-love-primary outline-none"
            />
            <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-love-primary focus:border-love-primary outline-none min-h-[100px]"
            placeholder="Write something sweet about this moment..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-love-secondary hover:bg-love-primary text-white font-medium py-3 rounded-xl transition-colors shadow-md active:scale-95"
        >
          Save Memory
        </button>
      </div>
    </form>
  );
}
