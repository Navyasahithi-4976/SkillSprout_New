import React, { useState } from 'react';
import { ArrowLeft, Triangle, CheckCircle, XCircle } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface Props { onBack: () => void; currentUser: string; }
interface Q { id: number; q: string; options: string[]; correct: number; }

// Grade 10 Trigonometry (Heights & Distances) aligned with NCERT
const QUESTIONS: Q[] = [
  { id: 1, q: 'If tan θ = opposite/adjacent, then for a right triangle with height 12 m and base 5 m, tan θ =', options: ['12/5', '5/12', '13/5', '5/13'], correct: 0 },
  { id: 2, q: 'sin(30°) equals', options: ['1', '√3/2', '1/2', '√2/2'], correct: 2 },
  { id: 3, q: 'Angle of elevation increases when the observer', options: ['Moves away from object', 'Moves closer to object', 'Object gets shorter', 'None'], correct: 1 },
  { id: 4, q: 'A tree casts a 10 m shadow when sun elevation is 30°. Height ≈', options: ['10√3 m', '5√3 m', '10/√3 m', '5/√3 m'], correct: 2 },
  { id: 5, q: 'cos^2 θ + sin^2 θ =', options: ['0', '1', '2', 'tan θ'], correct: 1 },
  { id: 6, q: 'From a point 20 m away, top of tower is at elevation 45°. Height =', options: ['10 m', '20 m', '20√2 m', '40 m'], correct: 1 },
  { id: 7, q: 'If a ladder of length 13 m makes 5-12-13 triangle, angle with ground is', options: ['arcsin(5/13)', 'arcsin(12/13)', 'arccos(5/13)', 'arctan(13/12)'], correct: 1 },
  { id: 8, q: 'tan(45°) equals', options: ['0', '1', '√3', '∞'], correct: 1 },
  { id: 9, q: 'If observer height is not negligible, we should', options: ['Ignore it', 'Add it to computed height', 'Subtract it', 'Multiply with distance'], correct: 1 },
  { id: 10, q: 'Two angles of depression from a cliff to a boat are 60° and 30°. The boat moves', options: ['Closer then away', 'Away then closer', 'Only closer', 'Only away'], correct: 0 }
];

const TrigonometryApplications10: React.FC<Props> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();
  const [idx,setIdx]=useState(0); const [selected,setSelected]=useState<number|null>(null); const [show,setShow]=useState(false); const [score,setScore]=useState(0); const [done,setDone]=useState(false);
  const handleSelect=(i:number)=>{ if(show) return; setSelected(i); setShow(true); if(i===QUESTIONS[idx].correct) setScore(s=>s+10); setTimeout(()=>handleNext(),800); };
  const handleNext=()=>{ if(idx<QUESTIONS.length-1){ setIdx(i=>i+1); setSelected(null); setShow(false);} else setDone(true); };

  if(done) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800 mb-6"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="bg-white rounded-xl shadow p-8 text-center"><Triangle className="w-10 h-10 text-emerald-600 mx-auto mb-2"/><h2 className="text-2xl font-bold mb-2">{t('gameComplete')}</h2><p className="text-gray-700">{t('totalPoints')}: {score}</p></div></div></div>
  );
  const q=QUESTIONS[idx];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><div className="flex items-center justify-between mb-6"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="hidden sm:block text-sm text-gray-700">{t('player')||'Player'}: {currentUser}</div></div><div className="bg-white rounded-xl shadow-sm p-8"><h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><Triangle className="w-5 h-5 mr-2"/>{q.q}</h3><div className="grid grid-cols-1 gap-3">{q.options.map((opt,i)=>{const correct=i===q.correct; const isSel=i===selected; let cls='w-full p-4 text-left border-2 rounded-lg transition-all duration-200 '; if(show){if(correct) cls+='border-green-500 bg-green-50 text-green-800'; else if(isSel) cls+='border-red-500 bg-red-50 text-red-800'; else cls+='border-gray-200 bg-gray-50 text-gray-500';} else {cls+='border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700';} return <button key={i} className={cls} onClick={()=>handleSelect(i)} disabled={show}><div className="flex items-center justify-between"><span>{opt}</span>{show&&correct&&<CheckCircle className="w-5 h-5 text-green-600"/>}{show&&isSel&&!correct&&<XCircle className="w-5 h-5 text-red-600"/>}</div></button>;})}</div></div></div></div>
  );
};

export default TrigonometryApplications10;
