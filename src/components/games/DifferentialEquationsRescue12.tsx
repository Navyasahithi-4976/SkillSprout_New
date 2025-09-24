import React, { useState } from 'react';

interface GameProps {
  onBack?: () => void;
  currentUser?: string;
}

type Mode = 'separable' | 'linearIF' | 'slopeField';

interface Puzzle {
  mode: Mode;
  prompt: string;
  answer: string; // normalized string answer
  hint: string;
}

function norm(s: string) { return s.trim().replace(/\s+/g, '').toLowerCase(); }

function makeSeparable(): Puzzle {
  // dy/dx = k y -> y = C e^{kx}. Ask for general solution form constantless
  const k = [1, 2, 3, -1, -2][Math.floor(Math.random()*5)];
  return {
    mode: 'separable',
    prompt: `Solve dy/dx = ${k} y. Enter general solution (omit constant), e.g., y=exp(x).`,
    answer: `y=exp(${k}x)`,
    hint: '∫ dy/y = ∫ k dx ⇒ ln y = kx + C ⇒ y = C e^{kx}. Omit C.'
  };
}

function makeLinearIF(): Puzzle {
  // y' + p y = q, simple constants
  const p = [1,2,3][Math.floor(Math.random()*3)], q = [0,1,2][Math.floor(Math.random()*3)];
  // We accept canonical solution y = A e^{-px} + q/p (if p!=0)
  return {
    mode: 'linearIF',
    prompt: `Solve y' + ${p} y = ${q}. Enter canonical solution form: y = A e^(-${p}x) + ${q}/${p} (omit A).`,
    answer: `y=aexp(-${p}x)+${q}/${p}`,
    hint: 'IF = e^{∫p dx}. y = Ce^{-px} + q/p.'
  };
}

function makeSlopeField(): Puzzle {
  // Concept: identify which qualitative description matches dy/dx = a x + b y trend
  const a = [1,-1,2][-~(Math.random()*3)|0] || 1; // ensure non-zero
  const b = [1,-1,0][Math.floor(Math.random()*3)];
  const signAt10 = Math.sign(a*1 + b*0);
  const trend = signAt10 > 0 ? 'increasing at x>0' : signAt10 < 0 ? 'decreasing at x>0' : 'flat along x-axis';
  return {
    mode: 'slopeField',
    prompt: `Consider dy/dx = ${a}x + ${b}y at point (1,0). Describe local trend: increasing at x>0, decreasing at x>0, or flat along x-axis?`,
    answer: trend,
    hint: 'Evaluate dy/dx at (1,0). Sign >0 increasing, <0 decreasing, 0 flat.'
  };
}

function makePuzzle(): Puzzle {
  const makers = [makeSeparable, makeLinearIF, makeSlopeField];
  return makers[Math.floor(Math.random()*makers.length)]();
}

const DifferentialEquationsRescue12: React.FC<GameProps> = ({ onBack, currentUser }) => {
  const [p, setP] = useState<Puzzle>(makePuzzle());
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [battery, setBattery] = useState(50);
  const [feedback, setFeedback] = useState<string | null>(null);

  const submit = () => {
    const s = norm(input);
    let ok = false;
    if (p.mode === 'separable') {
      ok = s === norm(p.answer) || s === norm('y = e^{'+p.answer.split('exp(')[1]); // accept exp vs e^()
    } else if (p.mode === 'linearIF') {
      // Accept y = A e^{-px} + q/p
      const base = norm(p.answer).replace('a','a');
      ok = /y=ae\^\(-\d+x\)\+\d+\/\d+/i.test(s) || s === base;
    } else {
      ok = s === norm(p.answer);
    }
    if (ok) {
      setScore(v => v + 10);
      setBattery(v => Math.min(100, v + 10));
      setFeedback('Autopilot updated!');
      setP(makePuzzle());
      setInput('');
    } else {
      setBattery(v => Math.max(0, v - 8));
      setFeedback('Check method. Hint: ' + p.hint);
    }
  };

  const reset = () => {
    setP(makePuzzle());
    setInput('');
    setScore(0);
    setBattery(50);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Differential Equations Rescue (Grade 12)</h1>
            <p className="text-gray-600 text-sm">Solve ODE prompts to guide the rescue drone.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onBack} className="px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
            <button onClick={reset} className="px-3 py-2 rounded bg-blue-100 text-blue-700 hover:bg-blue-200">Reset</button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-700">Player: <span className="font-semibold">{currentUser ?? 'You'}</span> • Score: <span className="font-semibold">{score}</span> • Battery: <span className="font-semibold">{battery}</span></div>

        <div className="bg-gray-50 rounded-xl p-4 border mb-4">
          <div className="font-semibold mb-2">{p.prompt}</div>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="Your answer" />
            <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Confirm</button>
          </div>
          {feedback && <div className="mt-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">{feedback}</div>}
        </div>

        <div className="text-sm text-gray-600">Hints: separable integrates to ln y = ∫k dx; linear IF uses e^(∫p dx); slope field uses sign of dy/dx.</div>
      </div>
    </div>
  );
};

export default DifferentialEquationsRescue12;
