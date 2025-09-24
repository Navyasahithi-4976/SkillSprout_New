import React, { useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Mode = 'zInterval' | 'tInterval' | 'zTest';

interface Puzzle {
  mode: Mode;
  prompt: string;
  answer: string; // normalized string (interval like (a,b) or decision like reject/do not reject)
  hint: string;
}

function norm(s: string) { return s.trim().replace(/\s+/g, '').toLowerCase(); }

function toInterval(lo: number, hi: number, dp = 2) {
  return `(${lo.toFixed(dp)}, ${hi.toFixed(dp)})`;
}

function makeZInterval(): Puzzle {
  // Known sigma, CI for mean: xbar ± z* sigma/sqrt(n)
  const xbar = 50 + Math.floor(Math.random()*20);
  const sigma = 10 + Math.floor(Math.random()*10);
  const n = 25 + Math.floor(Math.random()*25);
  const z = 1.96;
  const m = z * sigma / Math.sqrt(n);
  const lo = xbar - m; const hi = xbar + m;
  return {
    mode: 'zInterval',
    prompt: `Known σ. Compute 95% CI for mean with x̄=${xbar}, σ=${sigma}, n=${n}. Format: (lo, hi) with 2 d.p.`,
    answer: toInterval(lo, hi),
    hint: 'x̄ ± 1.96·σ/√n'
  };
}

function makeTInterval(): Puzzle {
  // Unknown sigma, CI for mean: xbar ± t* s/sqrt(n)
  const xbar = 60 + Math.floor(Math.random()*20);
  const s = 8 + Math.floor(Math.random()*10);
  const n = 15 + Math.floor(Math.random()*20);
  // Use approx t* ≈ 2.13 for df ~ 20; acceptable tolerance
  const t = 2.1;
  const m = t * s / Math.sqrt(n);
  const lo = xbar - m; const hi = xbar + m;
  return {
    mode: 'tInterval',
    prompt: `Unknown σ. Compute ~95% CI for mean with x̄=${xbar}, s=${s}, n=${n}. Format: (lo, hi) with 2 d.p.`,
    answer: toInterval(lo, hi),
    hint: 'x̄ ± t*·s/√n (use t*≈2.1)'
  };
}

function makeZTest(): Puzzle {
  // One-sample z test for mean with known sigma
  const mu0 = 100;
  const xbar = 100 + (Math.random() < 0.5 ? -1 : 1) * (2 + Math.floor(Math.random()*8));
  const sigma = 15;
  const n = 36;
  const z = (xbar - mu0) / (sigma / Math.sqrt(n));
  const reject = Math.abs(z) > 1.96;
  return {
    mode: 'zTest',
    prompt: `Test H0: μ=${mu0} vs two-sided at α=0.05 with x̄=${xbar}, σ=${sigma}, n=${n}. Decide: reject or do not reject.`,
    answer: reject ? 'reject' : 'donotreject',
    hint: '|z| > 1.96 ⇒ reject H0.'
  };
}

function makePuzzle(): Puzzle {
  const pick = [makeZInterval, makeTInterval, makeZTest];
  return pick[Math.floor(Math.random()*pick.length)]();
}

const StatsInferenceLab12: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [p, setP] = useState<Puzzle>(makePuzzle());
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [resources, setResources] = useState(50);
  const [feedback, setFeedback] = useState<string | null>(null);

  const submit = () => {
    const s = norm(input);
    const ans = norm(p.answer);
    let ok = false;
    if (p.mode === 'zTest') {
      ok = s === ans || (s.includes('reject') && ans==='reject') || (s.includes('not') && ans==='donotreject');
    } else {
      // Accept small tolerance on interval bounds
      const m = s.match(/^\((-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\)$/);
      if (m) {
        const lo = Number(m[1]); const hi = Number(m[2]);
        const [alo, ahi] = p.answer.replace(/[()\s]/g,'').split(',').map(Number);
        ok = Math.abs(lo - alo) <= 0.2 && Math.abs(hi - ahi) <= 0.2;
      }
    }
    if (ok) {
      setScore(v => v + 10);
      setResources(v => Math.min(100, v + 10));
      setFeedback('Correct! Experiment succeeded.');
      setP(makePuzzle());
      setInput('');
    } else {
      setResources(v => Math.max(0, v - 8));
      setFeedback('Check conditions/critical values. Hint: ' + p.hint);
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Statistical Inference Lab (Grade 12)</h1>
            <p className="text-gray-600 text-sm">Run experiments and decide with CIs/tests; manage limited resources.</p>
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
            <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder={p.mode==='zTest' ? 'reject / do not reject' : '(lo, hi)'} />
            <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Decide</button>
          </div>
          {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Hints: 95% z*≈1.96; t*≈2.1 for moderate df; two-sided reject if |z|&gt;1.96.</div>
      </div>
    </div>
  );
};

export default StatsInferenceLab12;
