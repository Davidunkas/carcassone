
import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { CheckCircle2, RefreshCcw, PartyPopper, Gamepad2 } from 'lucide-react';
import { MeepleIcon } from '../components/GameAssets';

interface Props {
  onRestart: () => void;
  onPlayLocal: () => void;
}

const SummaryScreen: React.FC<Props> = ({ onRestart, onPlayLocal }) => {
  const points = [
    "Coloca loseta que encaje.",
    "Pon meeple (si está libre).",
    "Puntúa si cierras algo.",
    "Campos dan puntos al final."
  ];

  return (
    <div className="h-full flex flex-col justify-between p-8 bg-slate-900 text-white">
      <div className="mt-12">
        <h2 className="text-4xl font-bold mb-2">¡Listo para jugar!</h2>
        <p className="text-slate-400 text-lg">Ya conoces lo básico.</p>

        <div className="mt-10 space-y-6">
          {points.map((pt, idx) => (
            <div key={idx} className="flex items-center gap-4 animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="text-xl font-light">{pt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 mb-8">
        <div className="relative">
             <MeepleIcon color="#ffffff" className="w-20 h-20 opacity-20" />
             <MeepleIcon color="#fbbf24" className="w-20 h-20 absolute top-0 left-0 animate-bounce" />
        </div>
        
        <div className="w-full space-y-4">
            <Button 
                onClick={onPlayLocal} 
                className="bg-white text-slate-900 hover:bg-slate-200 w-full h-14 text-lg font-bold shadow-lg shadow-white/10 flex items-center justify-center gap-2"
            >
                <Gamepad2 className="w-6 h-6" />
                Jugar Modo Local
            </Button>
            
            <button 
                onClick={onRestart}
                className="w-full py-4 text-slate-400 text-sm font-semibold flex items-center justify-center gap-2 hover:text-white transition-colors"
            >
                <RefreshCcw className="w-4 h-4" /> Repasar Guía
            </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryScreen;
