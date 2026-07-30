import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTestById, getAttemptsByTestId, getAnswerKey, saveAnswerKey } from '../store/db';
import OMRGrid from '../components/OMRGrid';
import { ArrowLeft, Save, FileWarning, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckTest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [answerKey, setLocalAnswerKey] = useState(null);

  // States for entering answer key mode
  const [isEnteringKey, setIsEnteringKey] = useState(false);
  const [tempKey, setTempKey] = useState({});

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const t = await getTestById(id);
      if (!t) {
        navigate('/');
        return;
      }
      setTest(t);

      const attempts = await getAttemptsByTestId(id);
      if (attempts.length > 0) {
        setAttempt(attempts[0]); // Load most recent attempt
      }

      const key = await getAnswerKey(id);
      if (key) {
        setLocalAnswerKey(key);
        setTempKey(key); // pre-fill for editing
      } else {
        setIsEnteringKey(true);
      }

      setLoading(false);
    }
    load();
  }, [id, navigate]);

  const handleSaveKey = async () => {
    try {
      const saved = await saveAnswerKey(id, tempKey);
      setLocalAnswerKey(saved);
      setIsEnteringKey(false);
    } catch (error) {
      console.error('Failed to save answer key', error);
      alert('Failed to save answer key.');
    }
  };

  const handleKeyChange = useCallback((qNum, option) => {
    setTempKey(prev => ({ ...prev, [qNum]: option }));
  }, []);

  const score = useMemo(() => {
    if (!answerKey || !attempt) return { correct: 0, wrong: 0, unattempted: 0 };

    let correct = 0;
    let wrong = 0;

    for (let i = 1; i <= test.questionsCount; i++) {
      const uAns = attempt.answers[i];
      const kAns = answerKey[i];

      if (uAns) {
        if (uAns === kAns) correct++;
        else wrong++;
      }
    }

    return {
      correct,
      wrong,
      unattempted: test.questionsCount - (correct + wrong)
    };
  }, [answerKey, attempt, test]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!test) return null;

  if (isEnteringKey) {
    return (
      <div className="pb-24">
        <div className="flex items-center justify-between mb-6 bg-amber-50 p-4 rounded-lg shadow-sm border border-amber-200 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-amber-700 hover:text-amber-900 transition-colors">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h2 className="text-xl font-bold text-amber-900">Enter Answer Key for: {test.name}</h2>
              <p className="text-sm text-amber-700">Please provide the correct answers to evaluate attempts.</p>
            </div>
          </div>
          <button
            onClick={handleSaveKey}
            className="flex items-center gap-2 bg-amber-600 text-white px-6 py-2 rounded-md font-medium hover:bg-amber-700 transition-colors shadow-sm"
          >
            <Save size={18} /> Save Key
          </button>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <OMRGrid
            count={test.questionsCount}
            answers={tempKey}
            onChange={handleKeyChange}
          />
        </div>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="text-center py-16 bg-white rounded-lg border border-gray-200 mt-10">
        <FileWarning className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
        <h3 className="text-xl font-medium text-gray-900">No attempts found</h3>
        <p className="mt-2 text-gray-500">You need to take the test first before checking it.</p>
        <button onClick={() => navigate(`/test/${id}`)} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Take Test Now
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-800 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Result: {test.name}</h2>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-sm text-gray-500">Checking your latest attempt</p>
              <button
                onClick={() => setIsEnteringKey(true)}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium underline"
              >
                Edit Answer Key
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-gray-50 px-6 py-3 rounded-md border border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase font-semibold">Score</p>
            <AnimatePresence mode="popLayout">
              <motion.p
                key={score.correct}
                initial={{ scale: 1.5, opacity: 0, color: '#3b82f6' }}
                animate={{ scale: 1, opacity: 1, color: '#16a34a' }}
                className="text-2xl font-bold text-green-600"
              >
                {score.correct} / {test.questionsCount}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="h-10 w-px bg-gray-300 hidden sm:block"></div>

          <div className="flex gap-4 text-sm font-medium">
            <div className="flex items-center gap-1 text-green-600">
              <div className="w-3 h-3 rounded-full bg-green-500"></div> Correct: {score.correct}
            </div>
            <div className="flex items-center gap-1 text-red-500">
              <div className="w-3 h-3 rounded-full bg-red-500"></div> Wrong: {score.wrong}
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <div className="w-3 h-3 rounded-full bg-gray-300"></div> Unattempted: {score.unattempted}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <OMRGrid
          count={test.questionsCount}
          answers={attempt.answers}
          readOnly={true}
          answerKey={answerKey}
          highlightMode={true}
        />
      </div>
    </div>
  );
}
