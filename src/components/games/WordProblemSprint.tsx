import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpenCheck, CheckCircle, Timer, XCircle } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface WordProblemSprintProps {
  onBack: () => void;
  currentUser: string;
}

interface Q {
  id: number;
  q: string;
  options: string[];
  correct: number;
}

const QUESTIONS: Q[] = [
  { id: 1, q: 'Ravi has 36 marbles. He shares them equally among 4 friends. How many does each get?', options: ['6', '7', '8', '9'], correct: 2 },
  { id: 2, q: 'A book has 120 pages. Riya reads 15 pages per day. How many days to finish?', options: ['6', '7', '8', '9'], correct: 2 },
  { id: 3, q: 'A shop sells pencils at ₹5 each. How many pencils can you buy with ₹45?', options: ['7', '8', '9', '10'], correct: 2 },
  { id: 4, q: 'A tank holds 60 liters. It is filled at 4 liters/min. How long to fill?', options: ['10 min', '12 min', '14 min', '15 min'], correct: 3 },
  { id: 5, q: 'One pizza is cut into 8 slices. You eat 3 slices. What fraction did you eat?', options: ['3/5', '3/8', '5/8', '8/3'], correct: 1 },
];

const WordProblemSprint: React.FC<WordProblemSprintProps> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [show, setShow] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || show) return;
    if (timeLeft <= 0) {
      setShow(true);
      setTimeout(() => handleNext(), 800);
      return;
    }
    const tmr = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(tmr);
  }, [timeLeft, show, done]);

  const handleSelect = (i: number) => {
    if (show) return;
    setSelected(i);
    setShow(true);
    if (i === QUESTIONS[idx].correct) {
      setScore((s) => s + 10);
    }
    setTimeout(() => handleNext(), 800);
  };

  const handleNext = () => {
    if (idx < QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
      setShow(false);
      setTimeLeft(25);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setShow(false);
    setScore(0);
    setTimeLeft(25);
    setDone(false);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800 mb-6">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('backToGames')}
          </button>
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <BookOpenCheck className="w-10 h-10 text-purple-500 mx-auto mb-2" />
            <h2 className="text-2xl font-bold mb-2">{t('gameComplete')}</h2>
            <p className="text-gray-700 mb-1">{t('totalPoints')}: {score}</p>
            <div className="space-x-3">
              <button onClick={restart} className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-medium">{t('playAgain')}</button>
              <button onClick={onBack} className="px-5 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium">{t('backToGames')}</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[idx];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('backToGames')}
          </button>
          <div className="flex items-center space-x-4 text-gray-700">
            <div className="flex items-center"><Timer className="w-5 h-5 text-orange-500 mr-2" /> {timeLeft}s</div>
            <div className="hidden sm:block text-sm">{t('player') || 'Player'}: {currentUser}</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">{q.q}</h3>
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((opt, i) => {
              const correct = i === q.correct;
              const isSel = i === selected;
              let cls = 'w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ';
              if (show) {
                if (correct) cls += 'border-green-500 bg-green-50 text-green-800';
                else if (isSel) cls += 'border-red-500 bg-red-50 text-red-800';
                else cls += 'border-gray-200 bg-gray-50 text-gray-500';
              } else {
                cls += 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700';
              }
              return (
                <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={show}>
                  <div className="flex items-center justify-between">
                    <span>{opt}</span>
                    {show && correct && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {show && isSel && !correct && <XCircle className="w-5 h-5 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WordProblemSprint;
