import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTestById, saveAttempt } from '../store/db';
import OMRGrid from '../components/OMRGrid';
import { ArrowLeft, Save } from 'lucide-react';

export default function TakeTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const t = await getTestById(id);
      if (!t) {
        navigate('/');
        return;
      }
      setTest(t);
      setLoading(false);
    }
    load();
  }, [id, navigate]);

  const handleAnswerChange = useCallback((qNum, option) => {
    setAnswers(prev => {
      // Toggle if clicking same option
      if (prev[qNum] === option) {
        const next = { ...prev };
        delete next[qNum];
        return next;
      }
      return { ...prev, [qNum]: option };
    });
  }, []);

  const handleSubmit = async () => {
    const confirm = window.confirm('Are you sure you want to submit your test?');
    if (!confirm) return;

    setSaving(true);
    try {
      await saveAttempt(test.id, answers);
      alert('Test submitted successfully!');
      navigate('/');
    } catch (error) {
      console.error('Failed to submit test', error);
      alert('Failed to submit test. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!test) return null;

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-800 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{test.name}</h2>
            <p className="text-sm text-gray-500">
              Answered: {answeredCount} / {test.questionsCount}
            </p>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 shadow-sm"
        >
          <Save size={18} />
          {saving ? 'Saving...' : 'Submit Test'}
        </button>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <OMRGrid
          count={test.questionsCount}
          answers={answers}
          onChange={handleAnswerChange}
        />
      </div>
    </div>
  );
}
