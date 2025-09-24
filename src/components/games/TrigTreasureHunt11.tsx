import React, { useMemo, useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Identity = {
  prompt: string;
  answer: string;
  hint: string;
};

const bank: Identity[] = [
  { prompt: 'Simplify: sin^2 x + cos^2 x = ?', answer: '1', hint: 'Pythagorean identity' },
  { prompt: 'Simplify: 1 + tan^2 x = ?', answer: 'sec^2 x', hint: 'Divide by cos^2 x' },
  { prompt: 'Simplify: 1 + cot^2 x = ?', answer: 'csc^2 x', hint: 'Divide by sin^2 x' },
  { prompt: 'Simplify: sin(2x) / (2 sin x cos x) = ?', answer: '1', hint: 'sin(2x)=2sinx cosx' },
  { prompt: 'Simplify: (1 - cos 2x) / 2 = ?', answer: 'sin^2 x', hint: 'Double-angle identities' },
  { prompt: 'Simplify: (1 + cos 2x) / 2 = ?', answer: 'cos^2 x', hint: 'Double-angle identities' },
];

function nextIdx(used: Set<number>): number {
  const options = bank.map((_, i) => i).filter(i => !used.has(i));
  return options[Math.floor(Math.random() * options.length)];
}

const TrigTreasureHunt11: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [used, setUsed] = useState<Set<number>>(new Set());
  const [idx, setIdx] = useState<number>(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [stage, setStage] = useState(1); // map stage 1..5
  const [feedback, setFeedback] = useState<string | null>(null);

  const identity = bank[idx];

  const submit = () => {
    const normalized = input.trim().replace(/\s+/g, '').toLowerCase();
    const target = identity.answer.replace(/\s+/g, '').toLowerCase();
    if (normalized === target) {
      setScore(s => s + 10);
      setFeedback('Correct! You found the next map clue.');
      const newUsed = new Set(used).add(idx);
      setUsed(newUsed);
      if (newUsed.size >= Math.min(5, bank.length)) {
        setFeedback('Treasure found! 🎉');
      } else {
        const n = nextIdx(newUsed);
        setIdx(n);
        setStage(st => st + 1);
      }
      setInput('');
    } else {
      setFeedback('Not quite. Try again or use a hint.');
    }
  };

  const reset = () => {
    setUsed(new Set());
    setIdx(0);
    setInput('');
    setScore(0);
    setStage(1);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-fuchsia-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Trig Treasure Hunt (Grade 11)</h1>
            <p className="text-gray-600 text-sm">Solve identities to unlock the next location on the map.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        {/* Map progress */}
        <div className="mb-4 text-sm text-gray-700">Stage: <span className="font-semibold">{stage}</span> / 5 • Score: <span className="font-semibold">{score}</span> • Player: {currentUser ?? 'You'}</div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          <div className="font-semibold mb-2">{identity.prompt}</div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type simplified result (e.g., sec^2 x, 1)"
              className="flex-1 border rounded px-3 py-2"
            />
            <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Unlock</button>
          </div>
          <div className="mt-2 text-xs text-gray-600">Hint: {identity.hint}</div>
          {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Tip: Use standard identities and double-angle relations.</div>
      </div>
    </div>
  );
};

export default TrigTreasureHunt11;
