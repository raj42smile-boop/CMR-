import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { Lightbulb, Zap, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const keyFacts = [
  { fact: "CMR 2017 came into force on 27th Nov 2017.", category: "History" },
  { fact: "Minimum age for a Mine Manager is 23 years.", category: "Personnel" },
  { fact: "Minimum age for a Competent Person is 20 years.", category: "Personnel" },
  { fact: "Notice of opening must be given 30 days in advance.", category: "Notices" },
  { fact: "Annual returns are due by 1st February.", category: "Returns" },
  { fact: "Mine plans must be updated every 3 months.", category: "Plans" },
  { fact: "Distance between two outlets must be at least 13.5m.", category: "Safety" },
  { fact: "Winding ropes for persons must have a safety factor of 10.", category: "Winding" },
  { fact: "Max gallery width in coal is 4.8 meters.", category: "Extraction" },
  { fact: "Max gallery height in coal is 3 meters.", category: "Extraction" },
  { fact: "Danger zone for water-logged workings is 60 meters.", category: "Safety" },
  { fact: "Graham's ratio is CO/O2 ratio.", category: "Gas" },
  { fact: "Incombustible content in coal dust must be ≥ 75%.", category: "Safety" },
  { fact: "Max inflammable gas in return air is 0.75%.", category: "Gas" },
  { fact: "Min air quantity per person is 6 m³/min.", category: "Ventilation" },
  { fact: "Min drinking water per person is 5 liters/day.", category: "Welfare" }
];

const ActivitiesView = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('facts'); // facts, challenge
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const challengeQuestions = [
    { q: "CMR 2017 applies to metal mines too.", a: false },
    { q: "Notice of opening is 30 days.", a: true },
    { q: "Manager age limit is 21 years.", a: false },
    { q: "Annual return date is 1st Jan.", a: false },
    { q: "Distance between outlets is 13.5m.", a: true },
    { q: "Safety factor for person winding is 10.", a: true },
    { q: "Max gallery height is 4.8m.", a: false },
    { q: "Drinking water min is 5 liters.", a: true }
  ];

  const handleChallenge = (answer) => {
    if (answer === challengeQuestions[challengeIndex].a) {
      setScore(score + 1);
    }
    if (challengeIndex < challengeQuestions.length - 1) {
      setChallengeIndex(challengeIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetChallenge = () => {
    setChallengeIndex(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="py-6">
      <Navigation onBack={onBack} title="Extra Activities" />

      <div className="flex gap-2 mb-6 p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl">
        <button
          onClick={() => setActiveTab('facts')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${activeTab === 'facts' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-500'}`}
        >
          <Lightbulb size={18} /> Key Facts
        </button>
        <button
          onClick={() => setActiveTab('challenge')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${activeTab === 'challenge' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-500'}`}
        >
          <Zap size={18} /> Quick Fire
        </button>
      </div>

      {activeTab === 'facts' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {keyFacts.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={index}
              className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
            >
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-500 mb-1 block">{item.category}</span>
              <p className="font-medium">{item.fact}</p>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'challenge' && (
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-xl text-center">
          {!showResult ? (
            <div>
              <div className="mb-8">
                <span className="text-sm font-bold text-gray-400">Question {challengeIndex + 1} of {challengeQuestions.length}</span>
                <h3 className="text-2xl font-bold mt-2">{challengeQuestions[challengeIndex].q}</h3>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => handleChallenge(true)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-6 rounded-2xl font-bold text-xl flex flex-col items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <CheckCircle2 size={32} /> True
                </button>
                <button
                  onClick={() => handleChallenge(false)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-6 rounded-2xl font-bold text-xl flex flex-col items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <XCircle size={32} /> False
                </button>
              </div>
            </div>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-3xl font-black mb-2">Challenge Complete!</h3>
              <p className="text-gray-500 mb-8 text-lg">You scored <span className="text-primary-600 font-black">{score}</span> out of {challengeQuestions.length}</p>
              <button
                onClick={resetChallenge}
                className="bg-primary-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default ActivitiesView;
