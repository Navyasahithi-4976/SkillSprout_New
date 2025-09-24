import React, { useEffect, useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type QType = 'timeDilation' | 'lengthContraction' | 'massEnergy';

interface Question {
  type: QType;
  prompt: string;
  answer: number; // SI base units (seconds, meters, joules)
  unit: string;
  hint: string;
}

function ri(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

const c = 3e8; // m/s

function gamma(v: number) { return 1 / Math.sqrt(1 - (v*v)/(c*c)); }

function makeQuestion(): Question {
  const t: QType[] = ['timeDilation', 'lengthContraction', 'massEnergy'];
  const type = t[ri(0, t.length - 1)];
  if (type === 'timeDilation') {
    // t = gamma * t0
    const t0 = ri(1, 9); // proper seconds
    const v = ri(1, 9) / 10 * c; // 0.1c .. 0.9c
    const g = gamma(v);
    const t = Number((g * t0).toFixed(3));
    return { type, prompt: `Proper time t0=${t0}s, ship speed v=${(v/c).toFixed(1)}c. Find dilated time t (s).`, answer: t, unit: 's', hint: 't = γ t0' };
  }
  if (type === 'lengthContraction') {
    // L = L0 / gamma
    const L0 = ri(100, 900); // meters
    const v = ri(1, 9) / 10 * c;
    const g = gamma(v);
    const L = Number((L0 / g).toFixed(2));
    return { type, prompt: `Proper length L0=${L0} m, v=${(v/c).toFixed(1)}c. Find contracted length L (m).`, answer: L, unit: 'm', hint: 'L = L0/γ' };
  }
  // E = mc^2
  const m = ri(1, 9); // kg
  const E = Number((m * c * c).toExponential(2));
  // We'll accept scientific notation value; compare by relative error on linear value
  return { type: 'massEnergy', prompt: `Mass m=${m} kg. Compute energy E = mc² (J). Use scientific notation (e.g., 9.00e+16).`, answer: m * c * c, unit: 'J', hint: 'E = mc²' };
}

function parseSci(s: string): number | null {
  const x = Number(s);
  return Number.isFinite(x) ? x : null;
}

const RelativityTimeRace12: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [q, setQ] = useState<Question>(makeQuestion());
  const [input, setInput] = useState('');
  const [progress, setProgress] = useState(0); // ship
  const [stability, setStability] = useState(100);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setProgress(p => Math.min(100, p + 0.4)), 60);
    return () => clearInterval(id);
  }, []);

  const submit = () => {
    const val = parseSci(input.trim());
    if (val == null) { setFeedback('Enter a numeric value (scientific notation allowed).'); return; }
    const ok = q.type === 'massEnergy' ? Math.abs((val - q.answer)/q.answer) <= 0.05 : Math.abs(val - q.answer) <= (q.type === 'lengthContraction' ? 0.5 : 0.01);
    if (ok) {
      setProgress(p => Math.min(100, p + 10));
      setFeedback('Stable warp! Correct.');
      setQ(makeQuestion());
      setInput('');
    } else {
      setStability(s => Math.max(0, s - 10));
      setFeedback(`Instability detected. Hint: ${q.hint}`);
    }
  };

  const reset = () => {
    setQ(makeQuestion());
    setInput('');
    setProgress(0);
    setStability(100);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Relativity Time Race (Grade 12)</h1>
            <p className="text-gray-600 text-sm">Solve relativity problems to keep your ship stable and finish the race.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-700">Player: <span className="font-semibold">{currentUser ?? 'You'}</span> • Stability: <span className="font-semibold">{stability}</span> • Progress: <span className="font-semibold">{progress.toFixed(0)}%</span></div>

        <div className="relative h-24 bg-gray-50 border rounded-xl overflow-hidden mb-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full h-1 bg-gradient-to-r from-gray-200 to-gray-300"/></div>
          <div className="absolute top-6 left-0 h-6 w-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center" style={{ transform: `translateX(${progress}%)` }}>🚀</div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          <div className="font-semibold mb-2">{q.prompt}</div>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder={`in ${q.unit}`} />
            <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Stabilize</button>
          </div>
          {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Hints: γ = 1/√(1−v²/c²); t = γ t0; L = L0/γ; E = mc².</div>
      </div>
    </div>
  );
};

export default RelativityTimeRace12;
