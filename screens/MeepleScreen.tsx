import React, { useState } from 'react';
import { MeepleIcon } from '../components/GameAssets';
import { Shield, Footprints, Church, Sprout } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  place: string;
  icon: any;
  color: string;
  textColor: string;
  bgColor: string;
  desc: string;
}

const roles: Role[] = [
  { 
    id: 'knight', 
    name: 'Caballero', 
    place: 'Ciudad', 
    icon: Shield, 
    color: '#2563eb', // blue-600
    textColor: 'text-blue-800',
    bgColor: 'bg-blue-100',
    desc: 'Se coloca dentro de una ciudad. Puntúa cuando la ciudad se cierra con murallas.' 
  },
  { 
    id: 'thief', 
    name: 'Ladrón', 
    place: 'Camino', 
    icon: Footprints, 
    color: '#d97706', // amber-600
    textColor: 'text-amber-800',
    bgColor: 'bg-amber-100',
    desc: 'Se coloca en un camino. Puntúa cuando el camino tiene un inicio y un fin.' 
  },
  { 
    id: 'monk', 
    name: 'Monje', 
    place: 'Monasterio', 
    icon: Church, 
    color: '#9333ea', // purple-600
    textColor: 'text-purple-800',
    bgColor: 'bg-purple-100',
    desc: 'Se coloca en el monasterio. Puntúa cuando está rodeado por otras 8 losetas.' 
  },
  { 
    id: 'farmer', 
    name: 'Campesino', 
    place: 'Campo', 
    icon: Sprout, 
    color: '#16a34a', // emerald-600
    textColor: 'text-emerald-800',
    bgColor: 'bg-emerald-100',
    desc: 'Se tumba en el campo. ¡No se recupera hasta el final del juego! Puntúa por ciudades completadas.' 
  },
];

const MeepleScreen: React.FC = () => {
  const [activeRole, setActiveRole] = useState<string>('knight');

  const selected = roles.find(r => r.id === activeRole) || roles[0];

  return (
    <div className="pt-24 px-6 pb-8 h-full flex flex-col">
      <h2 className="text-3xl font-bold mb-2 text-center">Tus Seguidores</h2>
      <p className="text-center text-slate-400 text-sm mb-8">Toca para ver sus funciones</p>

      {/* Selector */}
      <div className="flex justify-between mb-8 px-2">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => setActiveRole(role.id)}
            className={`flex flex-col items-center gap-2 transition-all duration-300 ${activeRole === role.id ? 'scale-110 opacity-100' : 'scale-90 opacity-50 grayscale'}`}
          >
             <div className={`p-3 rounded-full shadow-md transition-colors ${activeRole === role.id ? 'bg-white' : 'bg-slate-100'}`}>
                <MeepleIcon color={role.color} className={`w-8 h-8 transition-transform ${role.id === 'farmer' ? 'rotate-90' : ''}`} />
             </div>
             <span className="text-xs font-bold text-slate-600">{role.name}</span>
          </button>
        ))}
      </div>

      {/* Info Card */}
      <div className={`flex-1 rounded-3xl p-6 transition-colors duration-500 ease-in-out ${selected.bgColor} bg-opacity-50`}>
         <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-xl bg-white shadow-sm ${selected.textColor}`}>
                <selected.icon size={24} />
            </div>
            <div>
                <h3 className={`text-2xl font-bold ${selected.textColor}`}>{selected.name}</h3>
                <span className="text-xs uppercase tracking-wider font-semibold opacity-70">Ubicación: {selected.place}</span>
            </div>
         </div>
         
         <hr className={`border-${selected.color} opacity-20 mb-4`} />
         
         <p className="text-lg leading-relaxed text-slate-700">
            {selected.desc}
         </p>

         <div className="mt-6 bg-white/60 rounded-xl p-4 text-sm font-medium text-slate-600">
            {selected.id === 'farmer' ? (
                '⚠️ Cuidado: Los campesinos se quedan atrapados toda la partida.'
            ) : (
                'ℹ️ Al puntuar, el meeple vuelve a tu mano para usarlo de nuevo.'
            )}
         </div>
      </div>
    </div>
  );
};

export default MeepleScreen;