import React, { useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Mode = 'medicalTest' | 'urn';

interface Puzzle {
  mode: Mode;
  prompt: string;
  answer: number; // posterior probability (0..1) or required probability
  hint: string;
}

function round(n: number, dp = 4) { const f = Math.pow(10, dp); return Math.round(n * f) / f; }

function makeMedical(): Puzzle {
  // Compute P(D|+) given prevalence p, sensitivity se, specificity sp
  const p = round(0.01 + Math.random() * 0.29, 3); // 1%..30%
  const se = round(0.8 + Math.random() * 0.19, 2); // 0.80..0.99
  const sp = round(0.8 + Math.random() * 0.19, 2); // 0.80..0.99
  const num = se * p;
  const den = se * p + (1 - sp) * (1 - p);
  const post = num / den;
  return {
    mode: 'medicalTest',
    prompt: `A disease has prevalence p=${(p*100).toFixed(1)}%. A test has sensitivity ${se.toFixed(2)} and specificity ${sp.toFixed(2)}. If a person tests positive, compute P(disease | +) as a decimal to 3 d.p.`,
    answer: round(post, 3),
    hint: 'Bayes: P(D|+) = (se·p) / (se·p + (1−sp)·(1−p))'
  };
}

function makeUrn(): Puzzle {
  // Two urns with different compositions; choose urn A with prob q, compute P(Red)
  const q = round(0.3 + Math.random() * 0.6, 2);
  const aR = Math.floor(3 + Math.random() * 4); // 3..6 red
  const aB = Math.floor(3 + Math.random() * 4); // 3..6 blue
  const bR = Math.floor(3 + Math.random() * 4);
  const bB = Math.floor(3 + Math.random() * 4);
  const pa = q; const pb = 1 - q;
  const pRed = pa * (aR / (aR + aB)) + pb * (bR / (bR + bB));
  return {
    mode: 'urn',
    prompt: `Choose Urn A with probability q=${q.toFixed(2)} (else Urn B). Urn A has ${aR} red, ${aB} blue. Urn B has ${bR} red, ${bB} blue. Draw one ball. Compute P(Red) to 3 d.p.`,
    answer: round(pRed, 3),
    hint: 'Law of total probability: P(R) = q·P(R|A) + (1−q)·P(R|B)'
  };
}

function makePuzzle(): Puzzle {
  return Math.random() < 0.5 ? makeMedical() : makeUrn();
}

const ProbabilityBayesLab12: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [p, setP] = useState<Puzzle>(makePuzzle());
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [resources, setResources] = useState(50);
  const [feedback, setFeedback] = useState<string | null>(null);

  const submit = () => {
    const v = Number(input);
    if (!Number.isFinite(v)) { setFeedback('Enter a numeric probability (0..1).'); return; }
    const ok = Math.abs(v - p.answer) <= 0.01; // tolerance 0.01
    if (ok) {
      setScore(s => s + 10);
      setResources(r => Math.min(100, r + 10));
      setFeedback('Correct! Posterior updated.');
      setP(makePuzzle());
      setInput('');
    } else {
      setResources(r => Math.max(0, r - 8));
      setFeedback('Not quite. Hint: ' + p.hint);
    }
  };

  const reset = () => {
    setP(makePuzzle());
    setInput('');
    setScore(0);
    setResources(50);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Probability Bayes Lab (Grade 12)</h1>
            <p className="text-gray-600 text-sm">Update beliefs with Bayes. Manage limited lab resources.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-700">Player: <span className="font-semibold">{currentUser ?? 'You'}</span> • Score: <span className="font-semibold">{score}</span> • Resources: <span className="font-semibold">{resources}</span></div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          <div className="font-semibold mb-2">{p.prompt}</div>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="e.g., 0.423" />
            <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Update</button>
          </div>
          {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Hints: Bayes’ theorem and total probability rule are your best tools.</div>
      </div>
    </div>
  );
};

export default ProbabilityBayesLab12;
