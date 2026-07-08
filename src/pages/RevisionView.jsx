import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { Search, Book } from 'lucide-react';
import { allChapters } from '../data';

const RevisionView = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const allNotes = allChapters.flatMap(chapter =>
    chapter.notes.map(note => ({
      chapterTitle: chapter.title,
      content: note
    }))
  );

  const filteredNotes = allNotes.filter(note =>
    note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.chapterTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-6">
      <Navigation onBack={onBack} title="Revision Section" />

      <div className="mb-6 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="text-gray-400" size={20} />
        </div>
        <input
          type="text"
          placeholder="Search regulations, keywords, or chapters..."
          className="block w-full pl-10 pr-3 py-4 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-2 mb-2">
                <Book size={16} className="text-primary-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-primary-600">{note.chapterTitle}</span>
              </div>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                {note.content}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No matching regulations found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RevisionView;
