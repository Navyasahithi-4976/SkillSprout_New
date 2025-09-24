import React, { useMemo, useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Scenario = {
  reaction: string;
  question: string;
  change: 'increase' | 'decrease' | 'none';
  target: 'concentration' | 'pressure' | 'temperature';
  correctShift: 'left' | 'right' | 'none';
  hint: string;
};

const scenarios: Scenario[] = [
  {
    reaction: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = -92 kJ/mol',
    question: 'If pressure is increased, which way does equilibrium shift?',
    change: 'increase',
    target: 'pressure',
    correctShift: 'right',
    hint: 'Fewer moles on product side.'
  },
  {
    reaction: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = -92 kJ/mol',
    question: 'If temperature is increased, which way does equilibrium shift?',
    change: 'increase',
    target: 'temperature',
    correctShift: 'left',
    hint: 'Exothermic forward; heat favors reverse when T ↑.'
  },
  {
    reaction: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   ΔH = -197 kJ/mol',
    question: 'Removing SO₃ will shift equilibrium which way?',
    change: 'decrease',
    target: 'concentration',
    correctShift: 'right',
    hint: 'System tries to replace what is removed.'
  },
];

function pickScenario(): number { return Math.floor(Math.random() * scenarios.length); }

const EquilibriumChallenge11: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [idx, setIdx] = useState(pickScenario());
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const sc = scenarios[idx];

  const answer = (side: 'left' | 'right' | 'none') => {
    if (side === sc.correctShift) {
      setScore(s => s + 10);
      setFeedback('Correct! Reaction shifts ' + side + '.');
      setIdx(pickScenario());
    } else {
      setFeedback('Not quite. Hint: ' + sc.hint);
    }
  };

  const reset = () => {
    setIdx(pickScenario());
    setScore(0);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-sky-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Equilibrium Challenge (Grade 11)</h1>
            <p className="text-gray-600 text-sm">Use Le Chatelier’s principle to predict the direction of shift.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-700">Score: <span className="font-semibold">{score}</span> • Player: {currentUser ?? 'You'}</div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          <div className="font-semibold mb-1">Reaction:</div>
          <div className="mb-3">{sc.reaction}</div>
          <div className="font-semibold mb-2">{sc.question}</div>
          <div className="flex gap-2">
            <button onClick={() => answer('left')} className="px-4 py-2 rounded bg-red-100 text-red-700 hover:bg-red-200">Shift Left</button>
            <button onClick={() => answer('none')} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">No Change</button>
            <button onClick={() => answer('right')} className="px-4 py-2 rounded bg-green-100 text-green-700 hover:bg-green-200">Shift Right</button>
          </div>
          {feedback && <div className="mt-3 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Tip: Changes in pressure favor side with fewer gas moles; heat favors endothermic direction when increased.</div>
      </div>
    </div>
  );
};

export default EquilibriumChallenge11;
