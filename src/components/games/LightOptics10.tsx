import React, { useState } from 'react';
import { ArrowLeft, Triangle, CheckCircle, XCircle } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface Props { onBack: () => void; currentUser: string; }
interface Q { id: number; q: string; options: string[]; correct: number; }

// NCERT Grade 10: Light (Reflection and Refraction) basics & simple lens/mirror formulas
const QUESTIONS: Q[] = [
  { id: 1, q: 'Mirror formula is', options: ['1/f = 1/v + 1/u', 'f = u + v', 'v = fu', 'm = v + u'], correct: 0 },
  { id: 2, q: 'Magnification m for mirrors equals', options: ['h/u', 'h/v', 'v/u', 'u/v'], correct: 2 },
  { id: 3, q: 'For a concave mirror forming a real image, the image is usually', options: ['Inverted', 'Upright', 'Same size', 'Virtual'], correct: 0 },
  { id: 4, q: 'Lens formula is', options: ['1/f = 1/v - 1/u', 'f = uv', '1/f = 1/v + 1/u', 'v = u + f'], correct: 2 },
  { id: 5, q: 'Refractive index n equals', options: ['sin i / sin r', 'sin r / sin i', 'i/r', 'r/i'], correct: 0 },
  { id: 6, q: 'A convex lens typically forms a real image when object is', options: ['At infinity', 'Between F and 2F', 'Closer than F', 'At F'], correct: 1 },
  { id: 7, q: 'If u = -20 cm, v = 20 cm for a lens, magnification m =', options: ['1', '-1', '2', '-2'], correct: 1 },
  { id: 8, q: 'For small angles in radians, sin θ ≈', options: ['θ', 'θ^2', '1/θ', '0'], correct: 0 },
  { id: 9, q: 'Total internal reflection occurs when light travels from', options: ['Rarer to denser medium', 'Denser to rarer medium with i > critical', 'Any medium to air always', 'Vacuum to glass always'], correct: 1 },
  { id: 10, q: 'Power of lens (in diopters) equals', options: ['1/f (m)', 'f (cm)', 'f (m)', '1/f (cm)'], correct: 0 },
];

const LightOptics10: React.FC<Props> = ({ onBack, currentUser }) => {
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

export default LightOptics10;
