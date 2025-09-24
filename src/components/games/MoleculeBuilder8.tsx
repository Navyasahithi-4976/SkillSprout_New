import React, { useState } from 'react';
import { ArrowLeft, FlaskConical, AtSign } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface MoleculeBuilder8Props {
  onBack: () => void;
  currentUser: string;
}

type Atom = 'H' | 'O' | 'C';
interface Slot { id: number; atom: Atom | null }

const PALETTE: Atom[] = ['H', 'H', 'O', 'C'];

const MoleculeBuilder8: React.FC<MoleculeBuilder8Props> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();
  const [slots, setSlots] = useState<Slot[]>([
    { id: 1, atom: null },
    { id: 2, atom: null },
    { id: 3, atom: null },
  ]);
  const [message, setMessage] = useState<string>('Drag atoms to build H2O or CO2');

  const onDragStart = (e: React.DragEvent, atom: Atom) => {
    e.dataTransfer.setData('text/plain', atom);
  };
  const onDragOver = (e: React.DragEvent) => e.preventDefault();
  const onDrop = (slotId: number, e: React.DragEvent) => {
    e.preventDefault();
    const atom = e.dataTransfer.getData('text/plain') as Atom;
    setSlots(prev => prev.map(s => s.id === slotId ? { ...s, atom } : s));
    setMessage('');
  };

  const clear = () => {
    setSlots(slots.map(s => ({ ...s, atom: null })));
    setMessage('Drag atoms to build H2O or CO2');
  };

  const validate = () => {
    const arr = slots.map(s => s.atom).filter(Boolean) as Atom[];
    const count = (a: Atom) => arr.filter(x => x === a).length;
    const okH2O = count('H') === 2 && count('O') === 1 && arr.length === 3;
    const okCO2 = count('C') === 1 && count('O') === 2 && arr.length === 3;
    if (okH2O) setMessage('Great! H2O (water) formed.');
    else if (okCO2) setMessage('Great! CO2 (carbon dioxide) formed.');
    else setMessage('Not a valid target molecule. Try again!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('backToGames')}
          </button>
          <div className="hidden sm:block text-sm text-gray-700">{t('player') || 'Player'}: {currentUser}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Palette */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3 text-gray-800 font-semibold"><FlaskConical className="w-5 h-5" /> Palette</div>
            <div className="space-y-2">
              {PALETTE.map((a, idx) => (
                <div key={idx} draggable onDragStart={(e) => onDragStart(e, a)} className="px-3 py-2 rounded border bg-white hover:shadow cursor-move inline-flex items-center gap-2 w-24">
                  <AtSign className="w-4 h-4 text-emerald-600" /> {a}
                </div>
              ))}
            </div>
          </div>

          {/* Board */}
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm p-4">
            <div className="font-semibold text-gray-800 mb-3">Build Molecule</div>
            <div className="grid grid-cols-3 gap-3">
              {slots.map(s => (
                <div key={s.id} onDrop={(e) => onDrop(s.id, e)} onDragOver={onDragOver} className="aspect-square rounded-lg border-2 border-dashed flex items-center justify-center text-gray-500">
                  {s.atom ? s.atom : 'Drop atom'}
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <button onClick={validate} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Validate</button>
              <button onClick={clear} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 border">Clear</button>
            </div>
            {message && <div className="mt-3 text-sm text-gray-700">{message}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoleculeBuilder8;
