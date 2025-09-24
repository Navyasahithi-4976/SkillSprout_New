import React, { useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Puzzle = {
  prompt: string;
  answer: number;
  unit: string;
  hint: string;
};

function ri(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function makePuzzle(): Puzzle {
  // Randomly generate one of three thermodynamics puzzles
  const t = ri(1, 3);
  if (t === 1) {
    // Heat: Q = m c ΔT (water approximation c=4.2 kJ/kg·K)
    const m = ri(1, 5); // kg
    const dT = ri(5, 30); // K
    const c = 4.2; // kJ/kgK
    const Q = Number((m * c * dT).toFixed(1));
    return { prompt: `Heat added to ${m} kg of water for ΔT=${dT} K (c≈4.2 kJ/kg·K). Find Q (kJ).`, answer: Q, unit: 'kJ', hint: 'Q = m c ΔT' };
  }
  if (t === 2) {
    // Work by gas at constant pressure: W = P ΔV. Use P in kPa, V in L -> W in kJ (1 kPa·L = 1 J; 1000 J = 1 kJ)
    const P = ri(100, 400); // kPa
    const dV = ri(2, 12); // L
    const W = Number((P * dV / 1000).toFixed(2)); // kJ
    return { prompt: `At constant pressure P=${P} kPa, volume increases by ΔV=${dV} L. Find work W (kJ).`, answer: W, unit: 'kJ', hint: 'W = P ΔV; 1 kPa·L = 1 J' };
  }
  // Efficiency: η = W_out / Q_in * 100%
  const Qin = ri(500, 2000); // kJ
  const Wout = ri(100, Math.max(200, Math.floor(Qin * 0.6))); // kJ
  const eta = Number((Wout / Qin * 100).toFixed(1));
  return { prompt: `Engine takes Q_in=${Qin} kJ and outputs W_out=${Wout} kJ. Find efficiency η (%) to 1 d.p.`, answer: eta, unit: '%', hint: 'η = W_out / Q_in × 100%' };
}

const ThermoLabEscape11: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [p, setP] = useState<Puzzle>(makePuzzle());
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [doors, setDoors] = useState(0); // 0..3 doors to escape
  const [feedback, setFeedback] = useState<string | null>(null);

  const submit = () => {
    const val = Number(input);
    if (!Number.isFinite(val)) { setFeedback('Enter a number.'); return; }
    const ok = Math.abs(val - p.answer) <= Math.max(0.02 * Math.abs(p.answer), p.unit === '%' ? 0.2 : 0.2);
    if (ok) {
      setScore(s => s + 10);
      setDoors(d => d + 1);
      setFeedback(`Door unlocked! Correct ≈ ${p.answer} ${p.unit}.`);
      setP(makePuzzle());
      setInput('');
    } else {
      setFeedback(`Not yet. Hint: ${p.hint}`);
    }
  };

  const reset = () => {
    setP(makePuzzle());
    setInput('');
    setScore(0);
    setDoors(0);
    setFeedback(null);
  };

  const escaped = doors >= 3;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-red-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Thermodynamics Lab Escape (Grade 11)</h1>
            <p className="text-gray-600 text-sm">Unlock 3 doors by solving heat, work, and efficiency puzzles.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-700">Score: <span className="font-semibold">{score}</span> • Doors: <span className="font-semibold">{doors}/3</span> • Player: {currentUser ?? 'You'}</div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          {escaped ? (
            <div className="text-green-700">You escaped the lab! 🎉</div>
          ) : (
            <>
              <div className="font-semibold mb-2">{p.prompt}</div>
              <div className="flex gap-2">
                <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder={`in ${p.unit}`} />
                <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Unlock</button>
              </div>
              {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
            </>
          )}
        </div>

        <div className="text-sm text-gray-600">Hints: Q = m c ΔT; W = P ΔV; η = W_out / Q_in × 100%.</div>
      </div>
    </div>
  );
};

export default ThermoLabEscape11;
