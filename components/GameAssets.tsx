
import React from 'react';
import { TileDefinition } from '../types';

export const MeepleIcon = ({ color = "#2563eb", className = "w-8 h-8", filled = true }: { color?: string, className?: string, filled?: boolean }) => (
  <svg viewBox="0 0 100 100" className={className} fill={filled ? color : "none"} stroke={color} strokeWidth={filled ? "0" : "8"} strokeLinejoin="round">
    <path d="M50 15 C50 7 65 7 65 15 C65 23 50 23 50 15 M50 20 L25 35 L25 65 L35 65 L35 90 L65 90 L65 65 L75 65 L75 35 Z" />
  </svg>
);

export const TileBase = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`relative w-full h-full bg-carc-grass border border-carc-grassDark/20 overflow-hidden ${className}`}>
    {children}
  </div>
);

// --- Individual Tile Designs ---

export const RoadTile = () => (
  <TileBase>
    <div className="absolute top-1/2 left-0 w-full h-1/4 bg-carc-road -translate-y-1/2 border-y-2 border-dashed border-carc-roadDark/40"></div>
  </TileBase>
);

export const CityTile = () => (
  <TileBase>
    <div className="absolute top-0 left-0 w-full h-1/2 bg-carc-city rounded-b-[2rem] border-b-4 border-carc-cityDark">
       <div className="absolute bottom-2 left-4 w-2 h-2 bg-white/40 rounded-sm"></div>
       <div className="absolute bottom-4 right-8 w-3 h-3 bg-white/40 rounded-sm"></div>
    </div>
  </TileBase>
);

export const MonasteryTile = () => (
  <TileBase>
    <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-carc-monastery -translate-x-1/2 -translate-y-1/2 rotate-45 border-4 border-carc-monasteryDark shadow-sm flex items-center justify-center">
      <div className="w-1/2 h-1/2 bg-carc-monasteryDark/20 rotate-[-45deg]"></div>
    </div>
    <div className="absolute bottom-0 left-1/2 w-1/6 h-1/2 bg-carc-road -translate-x-1/2 border-x border-dashed border-carc-roadDark/40"></div>
  </TileBase>
);

export const ConflictTile = () => (
  <div className="flex gap-1 items-center">
     <div className="relative w-24 h-24 bg-carc-grass border-2 border-carc-grassDark/20 rounded-lg overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-16 h-16 bg-carc-city rounded-bl-3xl border-l-4 border-b-4 border-carc-cityDark"></div>
        <div className="absolute top-4 right-4 animate-bounce">
            <MeepleIcon color="#ef4444" className="w-8 h-8 drop-shadow-md" />
        </div>
     </div>
     <div className="w-8 h-2 bg-gray-300 rounded-full animate-pulse"></div>
     <div className="relative w-24 h-24 bg-carc-grass border-2 border-carc-grassDark/20 rounded-lg overflow-hidden shadow-md">
        <div className="absolute top-0 left-0 w-16 h-16 bg-carc-city rounded-br-3xl border-r-4 border-b-4 border-carc-cityDark"></div>
         <div className="absolute top-4 left-4 animate-bounce" style={{ animationDelay: '0.2s' }}>
            <MeepleIcon color="#3b82f6" className="w-8 h-8 drop-shadow-md" />
        </div>
     </div>
  </div>
);

// --- Game Logic Tile Renderer ---

export const SpecificTileRenderer = ({ type, rotation = 0 }: { type: string, rotation?: number }) => {
    
    const RotationWrapper = ({ children }: { children: React.ReactNode }) => (
        <div className="w-full h-full transition-transform duration-300 ease-out" style={{ transform: `rotate(${rotation * 90}deg)` }}>
            {children}
        </div>
    );

    switch (type) {
        case 'start': // City Top, Road Right, Grass Bottom, Road Left (Road straight horizontal)
            return (
                <RotationWrapper>
                    <TileBase>
                        {/* Road Horizontal */}
                        <div className="absolute top-1/2 left-0 w-full h-1/4 bg-carc-road -translate-y-1/2 border-y border-dashed border-carc-roadDark/40"></div>
                        {/* City Top */}
                        <div className="absolute top-0 left-0 w-full h-1/3 bg-carc-city rounded-b-[2rem] border-b-4 border-carc-cityDark z-10"></div>
                    </TileBase>
                </RotationWrapper>
            );
        case 'road_straight':
            return (
                <RotationWrapper>
                    <TileBase>
                         <div className="absolute top-0 left-1/2 h-full w-1/4 bg-carc-road -translate-x-1/2 border-x border-dashed border-carc-roadDark/40"></div>
                    </TileBase>
                </RotationWrapper>
            );
        case 'road_curve':
            return (
                <RotationWrapper>
                    <TileBase>
                        <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-carc-road rounded-tr-[4rem] border-t border-r border-dashed border-carc-roadDark/40"></div>
                        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-carc-grass rounded-tr-[2rem] z-10"></div>
                    </TileBase>
                </RotationWrapper>
            );
        case 'city_cap':
            return (
                <RotationWrapper>
                    <TileBase>
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-carc-city rounded-b-full border-b-4 border-carc-cityDark"></div>
                    </TileBase>
                </RotationWrapper>
            );
        case 'city_edge': // City Left
             return (
                <RotationWrapper>
                    <TileBase>
                        <div className="absolute top-0 left-0 h-full w-1/3 bg-carc-city rounded-r-[2rem] border-r-4 border-carc-cityDark"></div>
                    </TileBase>
                </RotationWrapper>
            );
        case 'crossroad':
             return (
                 <RotationWrapper>
                     <TileBase>
                         <div className="absolute top-0 left-1/2 h-full w-1/4 bg-carc-road -translate-x-1/2"></div>
                         <div className="absolute top-1/2 left-0 w-full h-1/4 bg-carc-road -translate-y-1/2"></div>
                         {/* Center Fix */}
                         <div className="absolute top-1/2 left-1/2 w-1/4 h-1/4 bg-carc-road -translate-x-1/2 -translate-y-1/2 z-10"></div>
                     </TileBase>
                 </RotationWrapper>
             );
        case 'monastery':
            return (
                <RotationWrapper>
                    <TileBase>
                         <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-carc-monastery -translate-x-1/2 -translate-y-1/2 rotate-45 border-4 border-carc-monasteryDark shadow-sm flex items-center justify-center z-10">
                            <div className="w-1/2 h-1/2 bg-carc-monasteryDark/20 rotate-[-45deg]"></div>
                        </div>
                        <div className="absolute bottom-0 left-1/2 w-1/6 h-1/2 bg-carc-road -translate-x-1/2 border-x border-dashed border-carc-roadDark/40"></div>
                    </TileBase>
                </RotationWrapper>
            );
        default:
            return <RoadTile />;
    }
}
