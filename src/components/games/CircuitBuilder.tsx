import React, { useMemo, useState } from 'react';
import { ArrowLeft, Zap, Battery, Lightbulb, Minus } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface CircuitBuilderProps {
  onBack: () => void;
  currentUser: string;
}

type PieceType = 'battery' | 'bulb' | 'resistor' | 'empty';

interface Piece {
  type: PieceType;
  // battery: volts; resistor/bulb: ohms
  value: number;
}

const DEFAULT_RESISTOR_VALUES = [5, 10, 20];
const DEFAULT_BULB_RESISTANCE = 10; // ohms
const DEFAULT_BATTERY_STEPS = [1.5, 3, 4.5];

const emptyPiece: Piece = { type: 'empty', value: 0 };

const Slot: React.FC<{
  index: number;
  piece: Piece;
  onDropPiece: (index: number, piece: Piece) => void;
  onClear: (index: number) => void;
  onCycle: (index: number) => void;
}> = ({ index, piece, onDropPiece, onClear, onCycle }) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    try {
      const parsed: Piece = JSON.parse(data);
      onDropPiece(index, parsed);
    } catch {}
  };

  const renderIcon = () => {
    switch (piece.type) {
      case 'battery':
        return <Battery className="w-5 h-5 mr-2 text-orange-600" />;
      case 'bulb':
        return <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />;
      case 'resistor':
        return <Minus className="w-5 h-5 mr-2 text-rose-600" />;
      default:
        return null;
    }
  };

  const label = () => {
    switch (piece.type) {
      case 'battery':
        return `${piece.value.toFixed(1)}V`;
      case 'bulb':
        return `${piece.value}\u03A9`;
      case 'resistor':
        return `${piece.value}\u03A9`;
      default:
        return 'Empty';
    }
  };

  return (
    <div
      className="aspect-square rounded-lg border-2 border-dashed bg-white flex flex-col items-center justify-center text-sm text-gray-700 select-none"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {piece.type === 'empty' ? (
        <span className="text-gray-400">Drop here</span>
      ) : (
        <>
          <div className="flex items-center mb-1">{renderIcon()}<span className="font-medium capitalize">{piece.type}</span></div>
          <div className="text-gray-500 mb-2">{label()}</div>
          <div className="flex gap-2">
            <button
              onClick={() => onCycle(index)}
              className="px-2 py-1 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
              title="Change value"
            >
              Change
            </button>
            <button
              onClick={() => onClear(index)}
              className="px-2 py-1 rounded bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
              title="Remove"
            >
              Clear
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const PaletteItem: React.FC<{ piece: Piece }> = ({ piece }) => {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(piece));
    e.dataTransfer.effectAllowed = 'copy';
  };
  const icon = piece.type === 'battery' ? (
    <Battery className="w-5 h-5 mr-2 text-orange-600" />
  ) : piece.type === 'bulb' ? (
    <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
  ) : (
    <Minus className="w-5 h-5 mr-2 text-rose-600" />
  );
  const label = piece.type === 'battery' ? `${piece.value.toFixed(1)}V` : `${piece.value}\u03A9`;

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="flex items-center justify-between px-3 py-2 rounded border bg-white hover:shadow cursor-move"
    >
      <div className="flex items-center"><span>{icon}</span><span className="capitalize">{piece.type}</span></div>
      <span className="text-gray-500 text-sm">{label}</span>
    </div>
  );
};

const CircuitBuilder: React.FC<CircuitBuilderProps> = ({ onBack, currentUser }) => {
  const { t } = useTranslation();

  // 6 slots in a simple series chain for Grade 6
  const [slots, setSlots] = useState<Piece[]>(Array.from({ length: 6 }, () => emptyPiece));

  const totals = useMemo(() => {
    const totalV = slots.reduce((v, p) => (p.type === 'battery' ? v + p.value : v), 0);
    const totalR = slots.reduce((r, p) => (p.type === 'resistor' || p.type === 'bulb' ? r + p.value : r), 0);
    const hasBattery = slots.some((p) => p.type === 'battery');
    const hasBulb = slots.some((p) => p.type === 'bulb');
    const isComplete = hasBattery && hasBulb; // assume implicit wires close the loop
    const current = isComplete && totalR > 0 ? totalV / totalR : 0;
    // bulb brightness proportional to current (simple model)
    const brightness = Math.min(1, current / 0.3); // 0.3A -> full brightness
    return { totalV, totalR, current, brightness, isComplete };
  }, [slots]);

  const placePiece = (index: number, piece: Piece) => {
    setSlots((prev) => prev.map((p, i) => (i === index ? { ...piece } : p)));
  };

  const clearPiece = (index: number) => {
    setSlots((prev) => prev.map((p, i) => (i === index ? emptyPiece : p)));
  };

  const cyclePieceValue = (index: number) => {
    setSlots((prev) =>
      prev.map((p, i) => {
        if (i !== index) return p;
        if (p.type === 'battery') {
          const idx = DEFAULT_BATTERY_STEPS.indexOf(p.value);
          const next = DEFAULT_BATTERY_STEPS[(idx + 1) % DEFAULT_BATTERY_STEPS.length];
          return { ...p, value: next };
        }
        if (p.type === 'resistor') {
          const idx = DEFAULT_RESISTOR_VALUES.indexOf(p.value);
          const next = DEFAULT_RESISTOR_VALUES[(idx + 1) % DEFAULT_RESISTOR_VALUES.length];
          return { ...p, value: next };
        }
        if (p.type === 'bulb') {
          // allow cycling a few preset resistances to show effect
          const choices = [8, 10, 15];
          const idx = choices.indexOf(p.value);
          const next = choices[(idx + 1) % choices.length];
          return { ...p, value: next };
        }
        return p;
      })
    );
  };

  const reset = () => setSlots(Array.from({ length: 6 }, () => emptyPiece));

  const palette: Piece[] = [
    { type: 'battery', value: 1.5 },
    { type: 'bulb', value: DEFAULT_BULB_RESISTANCE },
    { type: 'resistor', value: 5 },
    { type: 'resistor', value: 10 },
    { type: 'resistor', value: 20 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('backToGames')}
          </button>
          <div className="flex items-center space-x-4 text-gray-700">
            <div className="hidden sm:block text-sm">{t('player') || 'Player'}: {currentUser}</div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Palette */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center mb-3 text-gray-800 font-semibold"><Zap className="w-5 h-5 mr-2" /> Components</div>
            <div className="space-y-2">
              {palette.map((p, i) => (
                <PaletteItem key={i} piece={p} />
              ))}
            </div>
            <div className="mt-4 p-3 rounded bg-blue-50 text-blue-800 text-sm">
              Drag a component into a slot. Click Change to adjust values. Add at least one battery and one bulb to complete the circuit.
            </div>
          </div>

          {/* Board */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center mb-3 text-gray-800 font-semibold"><Zap className="w-5 h-5 mr-2" /> Series Board (6 slots)</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {slots.map((piece, idx) => (
                <Slot
                  key={idx}
                  index={idx}
                  piece={piece}
                  onDropPiece={placePiece}
                  onClear={clearPiece}
                  onCycle={cyclePieceValue}
                />
              ))}
            </div>

            {/* Readouts */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="bg-orange-50 rounded-lg p-3">
                <div className="text-xs text-gray-600">Total Voltage</div>
                <div className="text-xl font-bold text-orange-600">{totals.totalV.toFixed(1)} V</div>
              </div>
              <div className="bg-rose-50 rounded-lg p-3">
                <div className="text-xs text-gray-600">Total Resistance</div>
                <div className="text-xl font-bold text-rose-600">{totals.totalR.toFixed(1)} Ω</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3">
                <div className="text-xs text-gray-600">Current</div>
                <div className="text-xl font-bold text-emerald-600">{totals.current.toFixed(2)} A</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-3">
                <div className="text-xs text-gray-600">Bulb Brightness</div>
                <div className="text-xl font-bold text-yellow-600">{Math.round(totals.brightness * 100)}%</div>
              </div>
            </div>

            {!totals.isComplete && (
              <div className="mt-3 p-3 rounded bg-yellow-50 text-yellow-800 text-sm">
                Add at least one battery and one bulb to complete the circuit.
              </div>
            )}

            <div className="mt-4 flex gap-3">
              <button onClick={reset} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 border">Reset Board</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircuitBuilder;
