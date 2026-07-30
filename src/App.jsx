import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CreateTest from './pages/CreateTest';
import TakeTest from './pages/TakeTest';
import CheckTest from './pages/CheckTest';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <header className="bg-blue-600 text-white shadow-md p-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-2xl font-bold">OMR Mock Test App</h1>
          </div>
        </header>
        <main className="container mx-auto max-w-4xl p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateTest />} />
            <Route path="/test/:id" element={<TakeTest />} />
            <Route path="/check/:id" element={<CheckTest />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
