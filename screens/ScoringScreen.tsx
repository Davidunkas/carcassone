import React from 'react';
import { ShieldAlert } from 'lucide-react';

const ScoreRow = ({ title, points, note, colorClass }: { title: string, points: string, note: string, colorClass: string }) => (
  <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-3">
    <div>
        <h4 className={`font-bold ${colorClass}`}>{title}</h4>
        <p className="text-xs text-slate-400">{note}</p>
    </div>
    <div className="bg-slate-900 text-white font-bold px-3 py-1 rounded-lg text-sm">
        {points}
    </div>
  </div>
);

const ScoringScreen: React.FC = () => {
  return (
    <div className="pt-24 px-6 pb-8 h-full overflow-y-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Puntuación</h2>
      
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Durante el juego</h3>
        
        <ScoreRow 
          title="Ciudad" 
          points="2 pts / loseta" 
          note="+2 pts extra por cada escudo"
          colorClass="text-blue-600"
        />
        
        <ScoreRow 
          title="Camino" 
          points="1 pto / loseta" 
          note="Longitud total del camino"
          colorClass="text-amber-600"
        />
        
        <ScoreRow 
          title="Monasterio" 
          points="9 pts" 
          note="Cuando está totalmente rodeado"
          colorClass="text-purple-600"
        />
      </div>

      <div className="space-y-2 mt-8">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Al final del juego</h3>
        
        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-100 rounded-bl-full opacity-50 -mr-10 -mt-10"></div>
            <h4 className="font-bold text-emerald-800 text-lg mb-1">Campesinos</h4>
            <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-black text-emerald-600">3</span>
                <span className="text-emerald-700 font-medium">puntos</span>
            </div>
            <p className="text-sm text-emerald-800 opacity-80 leading-snug">
                Por cada <strong>ciudad completada</strong> que toque su campo.
            </p>
        </div>
        
        <div className="flex items-start gap-3 mt-4 bg-slate-100 p-3 rounded-lg text-xs text-slate-500">
           <ShieldAlert className="w-5 h-5 flex-shrink-0" />
           <p>Las estructuras incompletas al final del juego dan solo 1 punto por loseta (escudos valen 1 pto).</p>
        </div>
      </div>
    </div>
  );
};

export default ScoringScreen;