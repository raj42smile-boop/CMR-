import React from 'react';
import Navigation from '../components/Navigation';
import { Check } from 'lucide-react';

const NotesView = ({ chapter, onBack, onComplete }) => {
  return (
    <div className="py-6">
      <Navigation onBack={onBack} title={`${chapter.title} - Notes`} />

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg prose dark:prose-invert max-w-none">
        <h1 className="text-2xl font-bold mb-6 border-b pb-4">{chapter.title}</h1>

        <div className="space-y-4 text-lg leading-relaxed">
          {chapter.notes.map((note, index) => {
            if (note.startsWith('- ')) {
              return <li key={index} className="ml-4 list-none flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 bg-primary-600 rounded-full shrink-0"></span>
                <span>{note.substring(2)}</span>
              </li>;
            }
            if (note.endsWith(':')) {
              return <h3 key={index} className="text-xl font-semibold mt-6 mb-2">{note}</h3>;
            }
            return <p key={index}>{note}</p>;
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={onComplete}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <Check size={24} /> Mark as Read & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesView;
