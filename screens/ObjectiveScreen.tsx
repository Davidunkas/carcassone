import React from 'react';
import { Map, Trophy, Target } from 'lucide-react';
import { CityTile, RoadTile, MonasteryTile } from '../components/GameAssets';

const ObjectiveScreen: React.FC = () => {
  return (
    <div className="pt-24 px-6 pb-8 h-full flex flex-col items-center text-center">
      <div className="bg-blue-100 p-4 rounded-full mb-6">
        <Target className="w-10 h-10 text-blue-600" />
      </div>
      
      <h2 className="text-3xl font-bold mb-4">El Objetivo</h2>
      
      <p className="text-xl text-slate-600 font-light leading-relaxed mb-8">
        Construye un mapa medieval conectando losetas y colocando seguidores para 
        <strong className="text-slate-900 font-bold"> conseguir la mayor cantidad de puntos</strong>.
      </p>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm mt-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="scale-75 mb-2">
                <CityTile />
            </div>
            <span className="font-semibold text-sm">Ciudades</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="scale-75 mb-2">
                <RoadTile />
            </div>
             <span className="font-semibold text-sm">Caminos</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="scale-75 mb-2">
                <MonasteryTile />
            </div>
             <span className="font-semibold text-sm">Monasterios</span>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl shadow-sm border border-emerald-100 flex flex-col items-center justify-center">
            <Map className="w-12 h-12 text-emerald-600 mb-2" />
             <span className="font-semibold text-sm text-emerald-800">Campos</span>
        </div>
      </div>
      
      <div className="mt-8 bg-amber-50 px-4 py-3 rounded-xl flex items-center gap-3 border border-amber-100">
         <Trophy className="w-5 h-5 text-amber-600" />
         <span className="text-sm text-amber-800 text-left">El jugador con más puntos al acabarse las losetas gana.</span>
      </div>
    </div>
  );
};

export default ObjectiveScreen;