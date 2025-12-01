import React from 'react';
import { Layers, MapPin, UserPlus } from 'lucide-react';

const StepCard = ({ number, title, desc, icon: Icon, delay }: { number: string, title: string, desc: string, icon: any, delay: string }) => (
  <div className={`flex gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100 items-start animate-slide-up`} style={{ animationDelay: delay }}>
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-50 border-2 border-slate-100 flex items-center justify-center text-xl font-bold text-slate-400 relative">
        {number}
        <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full">
            <Icon className="w-3 h-3" />
        </div>
    </div>
    <div className="text-left">
        <h3 className="font-bold text-lg text-slate-800">{title}</h3>
        <p className="text-slate-500 text-sm leading-snug mt-1">{desc}</p>
    </div>
  </div>
);

const TurnScreen: React.FC = () => {
  return (
    <div className="pt-24 px-6 pb-8 h-full">
      <h2 className="text-3xl font-bold mb-8 text-center">En tu turno</h2>
      
      <div className="space-y-4">
        <StepCard 
          number="1"
          title="Robar y Colocar"
          desc="Roba una loseta al azar y colócala en el mapa. ¡El dibujo debe coincidir!"
          icon={Layers}
          delay="0.1s"
        />
        
        <div className="flex justify-center h-8 border-l-2 border-dashed border-slate-300 ml-10 my-2 opacity-50"></div>

        <StepCard 
          number="2"
          title="Colocar Meeple"
          desc="(Opcional) Pon un meeple de tu reserva en la loseta que acabas de poner."
          icon={MapPin}
          delay="0.2s"
        />

        <div className="flex justify-center h-8 border-l-2 border-dashed border-slate-300 ml-10 my-2 opacity-50"></div>

        <StepCard 
          number="3"
          title="Puntuar"
          desc="Si completas un camino, ciudad o monasterio, recuperas tu meeple y sumas puntos."
          icon={UserPlus}
          delay="0.3s"
        />
      </div>

      <div className="mt-8 p-4 bg-red-50 text-red-800 rounded-xl text-sm border border-red-100 text-center">
        <strong>Importante:</strong> Solo puedes colocar un meeple si esa estructura (camino, ciudad, etc.) no tiene ya otro meeple.
      </div>
    </div>
  );
};

export default TurnScreen;