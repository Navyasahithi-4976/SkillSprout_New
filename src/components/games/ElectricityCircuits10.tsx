import React, { useState } from 'react';
import { ArrowLeft, Zap, CheckCircle, XCircle } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface Props { onBack: () => void; currentUser: string; }
interface Q { id: number; q: string; options: string[]; correct: number; }

// Grade 10 Physics (NCERT): Ohm's Law, Series/Parallel, Equivalent Resistance, Power
const QUESTIONS: Q[] = [
  { id: 1, q: "Ohm's law states V =", options: ['IR', 'I/R', 'R/I', 'I^2 R'], correct: 0 },
  { id: 2, q: 'For resistors in series, equivalent resistance is', options: ['R1 + R2 + ...', '1/(1/R1 + 1/R2 + ...)', 'R1R2', 'max(R1,R2)'], correct: 0 },
  { id: 3, q: 'For resistors in parallel, equivalent resistance is', options: ['R1 + R2', 'R1R2/(R1+R2)', 'R1 - R2', 'R1R2R3'], correct: 1 },
  { id: 4, q: 'Power consumed P equals', options: ['VI', 'I^2 R', 'V^2/R', 'All of these (context dependent)'], correct: 3 },
  { id: 5, q: 'A 2 Ω and 3 Ω resistor in series have Req =', options: ['1.2 Ω', '5 Ω', '0.83 Ω', '2.5 Ω'], correct: 1 },
  { id: 6, q: 'A 2 Ω and 3 Ω resistor in parallel have Req ≈', options: ['5 Ω', '2.5 Ω', '1.2 Ω', '0.4 Ω'], correct: 2 },
  { id: 7, q: 'If V = 12 V and R = 4 Ω, current I =', options: ['2 A', '3 A', '4 A', '8 A'], correct: 1 },
  { id: 8, q: 'Fuse protects circuits by', options: ['Increasing current', 'Breaking the circuit when current is high', 'Storing charge', 'Lowering voltage'], correct: 1 },
  { id: 9, q: 'In household wiring, devices are connected mostly in', options: ['Series', 'Parallel', 'Series-Parallel', 'None'], correct: 1 },
  { id: 10, q: 'If I = 2 A through 5 Ω, power P =', options: ['5 W', '10 W', '20 W', '40 W'], correct: 2 }
];

const ElectricityCircuits10: React.FC<Props> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();
  const [idx,setIdx]=useState(0); const [selected,setSelected]=useState<number|null>(null); const [show,setShow]=useState(false); const [score,setScore]=useState(0); const [done,setDone]=useState(false);
  const handleSelect=(i:number)=>{ if(show) return; setSelected(i); setShow(true); if(i===QUESTIONS[idx].correct) setScore(s=>s+10); setTimeout(()=>handleNext(),800); };
  const handleNext=()=>{ if(idx<QUESTIONS.length-1){ setIdx(i=>i+1); setSelected(null); setShow(false);} else setDone(true); };

  if(done) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800 mb-6"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="bg-white rounded-xl shadow p-8 text-center"><Zap className="w-10 h-10 text-emerald-600 mx-auto mb-2"/><h2 className="text-2xl font-bold mb-2">{t('gameComplete')}</h2><p className="text-gray-700">{t('totalPoints')}: {score}</p></div></div></div>
  );
  const q=QUESTIONS[idx];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><div className="flex items-center justify-between mb-6"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="hidden sm:block text-sm text-gray-700">{t('player')||'Player'}: {currentUser}</div></div><div className="bg-white rounded-xl shadow-sm p-8"><h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><Zap className="w-5 h-5 mr-2"/>{q.q}</h3><div className="grid grid-cols-1 gap-3">{q.options.map((opt,i)=>{const correct=i===q.correct; const isSel=i===selected; let cls='w-full p-4 text-left border-2 rounded-lg transition-all duration-200 '; if(show){if(correct) cls+='border-green-500 bg-green-50 text-green-800'; else if(isSel) cls+='border-red-500 bg-red-50 text-red-800'; else cls+='border-gray-200 bg-gray-50 text-gray-500';} else {cls+='border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700';} return <button key={i} className={cls} onClick={()=>handleSelect(i)} disabled={show}><div className="flex items-center justify-between"><span>{opt}</span>{show&&correct&&<CheckCircle className="w-5 h-5 text-green-600"/>}{show&&isSel&&!correct&&<XCircle className="w-5 h-5 text-red-600"/>}</div></button>;})}</div></div></div></div>
  );
};

export default ElectricityCircuits10;
