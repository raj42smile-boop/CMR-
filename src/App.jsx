import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import ChapterDetail from './pages/ChapterDetail';
import NotesView from './pages/NotesView';
import FlashcardsView from './pages/FlashcardsView';
import QuizView from './pages/QuizView';
import RevisionView from './pages/RevisionView';
import ActivitiesView from './pages/ActivitiesView';
import Header from './components/Header';
import { allChapters } from './data';

function App() {
  const [view, setView] = useState('dashboard'); // dashboard, detail, notes, flashcards, quiz, revision, activities
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const savedProgress = localStorage.getItem('cmr_progress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  const saveProgress = (chapterId, type) => {
    const newProgress = { ...progress };
    if (!newProgress[chapterId]) newProgress[chapterId] = {};
    newProgress[chapterId][type] = true;
    setProgress(newProgress);
    localStorage.setItem('cmr_progress', JSON.stringify(newProgress));
  };

  const selectedChapter = allChapters.find(c => c.id === selectedChapterId);

  const navigateTo = (newView, chapterId = selectedChapterId) => {
    setView(newView);
    if (chapterId !== undefined) {
      setSelectedChapterId(chapterId);
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 pb-10">
      <Header onHome={() => navigateTo('dashboard')} />

      <main className="max-w-4xl mx-auto px-4 pt-4">
        {view === 'dashboard' && (
          <Dashboard
            chapters={allChapters}
            progress={progress}
            onSelectChapter={(id) => navigateTo('detail', id)}
            onSelectRevision={() => navigateTo('revision')}
            onSelectActivities={() => navigateTo('activities')}
          />
        )}

        {view === 'revision' && (
          <RevisionView onBack={() => navigateTo('dashboard')} />
        )}

        {view === 'activities' && (
          <ActivitiesView onBack={() => navigateTo('dashboard')} />
        )}

        {view === 'detail' && selectedChapter && (
          <ChapterDetail
            chapter={selectedChapter}
            progress={progress[selectedChapterId] || {}}
            onBack={() => navigateTo('dashboard')}
            onSelectMode={(mode) => navigateTo(mode)}
          />
        )}

        {view === 'notes' && selectedChapter && (
          <NotesView
            chapter={selectedChapter}
            onBack={() => navigateTo('detail')}
            onComplete={() => {
              saveProgress(selectedChapterId, 'notes');
              navigateTo('detail');
            }}
          />
        )}

        {view === 'flashcards' && selectedChapter && (
          <FlashcardsView
            chapter={selectedChapter}
            onBack={() => navigateTo('detail')}
            onComplete={() => {
              saveProgress(selectedChapterId, 'flashcards');
              navigateTo('detail');
            }}
          />
        )}

        {view === 'quiz' && selectedChapter && (
          <QuizView
            chapter={selectedChapter}
            onBack={() => navigateTo('detail')}
            onComplete={() => {
              saveProgress(selectedChapterId, 'quiz');
              navigateTo('detail');
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
