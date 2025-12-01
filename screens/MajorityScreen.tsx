import React from 'react';
import { ConflictTile, MeepleIcon } from '../components/GameAssets';
import { Users } from 'lucide-react';

const MajorityScreen: React.FC = () => {
  return (
    <div className="pt-24 px-6 pb-8 h-full flex flex-col items-center text-center">
      <div className="bg-orange-100 p-4 rounded-full mb-6">
        <Users className="w-10 h-10 text-orange-600" />
      </div>

      <h2 className="text-3xl font-bold mb-4">Conflictos</h2>
      <p className="text-slate-600 mb-8 leading-relaxed">
        A veces, dos zonas separadas se unen. Si hay meeples de distintos jugadores, ¡hay conflicto!
      </p>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 w-full flex flex-col items-center mb-6">
         <ConflictTile />
         
         <div className="mt-6 flex justify-between w-full text-sm font-bold">
            <div className="text-red-500 flex flex-col items-center">
               <span>Jugador Rojo</span>
               <div className="flex mt-1">
                  <MeepleIcon color="#ef4444" className="w-4 h-4" />
               </div>
            </div>
            <div className="text-blue-500 flex flex-col items-center">
               <span>Jugador Azul</span>
               <div className="flex mt-1">
                  <MeepleIcon color="#3b82f6" className="w-4 h-4" />
                  <MeepleIcon color="#3b82f6" className="w-4 h-4 -ml-2" />
               </div>
            </div>
         </div>
      </div>

      <div className="text-left w-full space-y-4">
          <div className="flex gap-3 items-start">
             <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1">1</div>
             <p className="text-sm text-slate-700">Gana quien tenga <strong>más meeples</strong> en la zona.</p>
          </div>
          <div className="flex gap-3 items-start">
             <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1">2</div>
             <p className="text-sm text-slate-700">En caso de empate, <strong>ambos</strong> jugadores reciben los puntos completos.</p>
          </div>
      </div>
    </div>
  );
};

export default MajorityScreen;