import React, { useState } from 'react';
import { ArrowLeft, Beaker, CheckCircle, XCircle } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface ChemistryReactions9Props { onBack: () => void; currentUser: string; }
interface Q { id: number; q: string; options: string[]; correct: number; }

const QUESTIONS: Q[] = [
  { id: 1, q: 'Combination reaction example', options: ['2H2 + O2 → 2H2O', 'CaCO3 → CaO + CO2', 'Zn + CuSO4 → ZnSO4 + Cu', '2KClO3 → 2KCl + 3O2'], correct: 0 },
  { id: 2, q: 'Decomposition reaction example', options: ['Mg + O2 → MgO', 'AgNO3 + NaCl → AgCl + NaNO3', '2KClO3 → 2KCl + 3O2', 'HCl + NaOH → NaCl + H2O'], correct: 2 },
  { id: 3, q: 'Single displacement example', options: ['Na2SO4 + BaCl2 → BaSO4 + 2NaCl', 'Zn + H2SO4 → ZnSO4 + H2', 'H2 + Cl2 → 2HCl', '2HgO → 2Hg + O2'], correct: 1 },
  { id: 4, q: 'Neutralization is', options: ['Acid + base → salt + water', 'Metal + acid → salt + H2', 'Gas + solid → liquid', 'None'], correct: 0 },
  { id: 5, q: 'Balanced equation has', options: ['Equal atoms each side', 'More on left', 'More on right', 'Does not matter'], correct: 0 },
];

const ChemistryReactions9: React.FC<ChemistryReactions9Props> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();
  const [idx,setIdx]=useState(0); const [selected,setSelected]=useState<number|null>(null); const [show,setShow]=useState(false); const [score,setScore]=useState(0); const [done,setDone]=useState(false);
  const handleSelect=(i:number)=>{ if(show) return; setSelected(i); setShow(true); if(i===QUESTIONS[idx].correct) setScore(s=>s+10); setTimeout(()=>handleNext(),800); };
  const handleNext=()=>{ if(idx<QUESTIONS.length-1){ setIdx(i=>i+1); setSelected(null); setShow(false);} else setDone(true); };

  if(done) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800 mb-6"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="bg-white rounded-xl shadow p-8 text-center"><Beaker className="w-10 h-10 text-orange-600 mx-auto mb-2"/><h2 className="text-2xl font-bold mb-2">{t('gameComplete')}</h2><p className="text-gray-700">{t('totalPoints')}: {score}</p></div></div></div>
  );
  const q=QUESTIONS[idx];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4"><div className="max-w-2xl mx-auto"><div className="flex items-center justify-between mb-6"><button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800"><ArrowLeft className="w-5 h-5 mr-2"/>{t('backToGames')}</button><div className="hidden sm:block text-sm text-gray-700">{t('player')||'Player'}: {currentUser}</div></div><div className="bg-white rounded-xl shadow-sm p-8"><h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><Beaker className="w-5 h-5 mr-2"/>{q.q}</h3><div className="grid grid-cols-1 gap-3">{q.options.map((opt,i)=>{const correct=i===q.correct; const isSel=i===selected; let cls='w-full p-4 text-left border-2 rounded-lg transition-all duration-200 '; if(show){if(correct) cls+='border-green-500 bg-green-50 text-green-800'; else if(isSel) cls+='border-red-500 bg-red-50 text-red-800'; else cls+='border-gray-200 bg-gray-50 text-gray-500';} else {cls+='border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700';} return <button key={i} className={cls} onClick={()=>handleSelect(i)} disabled={show}><div className="flex items-center justify-between"><span>{opt}</span>{show&&correct&&<CheckCircle className="w-5 h-5 text-green-600"/>}{show&&isSel&&!correct&&<XCircle className="w-5 h-5 text-red-600"/>}</div></button>;})}</div></div></div></div>
  );
};

export default ChemistryReactions9;
