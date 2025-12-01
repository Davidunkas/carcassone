import React from 'react';
import { Button } from '../components/ui/Button';
import { CityTile, RoadTile, MeepleIcon } from '../components/GameAssets';
import { Play } from 'lucide-react';

interface Props {
  onStart: () => void;
}

const StartScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col justify-between p-8 bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="mt-12">
        <span className="text-sm font-bold tracking-widest text-blue-600 uppercase">Guía Rápida</span>
        <h1 className="text-5xl font-black text-slate-900 mt-2 leading-tight">
          Cómo jugar a<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Carcassonne
          </span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 leading-relaxed">
          Aprende las reglas básicas en menos de 3 minutos y empieza a construir tu imperio medieval.
        </p>
      </div>

      <div className="relative h-64 w-full flex items-center justify-center my-8">
         {/* Decorative composition */}
         <div className="absolute top-0 left-4 rotate-[-10deg] transform scale-90 opacity-80">
            <RoadTile />
         </div>
         <div className="absolute bottom-4 right-4 rotate-[15deg] transform scale-90 opacity-80">
            <CityTile />
         </div>
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 animate-float">
            <div className="relative">
                <MeepleIcon className="w-24 h-24 drop-shadow-2xl text-blue-600" color="#2563eb" />
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 rounded-full p-2 shadow-lg">
                  <Play className="w-6 h-6 text-yellow-900 fill-current" />
                </div>
            </div>
         </div>
      </div>

      <div className="mb-8">
        <Button onClick={onStart} fullWidth className="h-16 text-lg">
          Empezar
        </Button>
        <p className="text-center text-xs text-slate-400 mt-4">
          Diseñado para nuevos jugadores
        </p>
      </div>
    </div>
  );
};

export default StartScreen;