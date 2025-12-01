
import React, { useState, useEffect } from 'react';
import { ScreenStep } from './types';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { Button } from './components/ui/Button';

// Screens
import StartScreen from './screens/StartScreen';
import ObjectiveScreen from './screens/ObjectiveScreen';
import TurnScreen from './screens/TurnScreen';
import MeepleScreen from './screens/MeepleScreen';
import ScoringScreen from './screens/ScoringScreen';
import MajorityScreen from './screens/MajorityScreen';
import SummaryScreen from './screens/SummaryScreen';
import GameScreen from './screens/GameScreen';

const TOTAL_STEPS = 7;

export default function App() {
  const [currentStep, setCurrentStep] = useState<ScreenStep>(ScreenStep.START);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setDirection('forward');
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setDirection('back');
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStart = () => {
    setDirection('back');
    setCurrentStep(ScreenStep.START);
  };

  const startGame = () => {
    setCurrentStep(ScreenStep.GAME);
  }

  const renderScreen = () => {
    switch (currentStep) {
      case ScreenStep.START: return <StartScreen onStart={nextStep} />;
      case ScreenStep.OBJECTIVE: return <ObjectiveScreen />;
      case ScreenStep.TURN_STEPS: return <TurnScreen />;
      case ScreenStep.MEEPLES: return <MeepleScreen />;
      case ScreenStep.SCORING: return <ScoringScreen />;
      case ScreenStep.MAJORITY: return <MajorityScreen />;
      case ScreenStep.SUMMARY: return <SummaryScreen onRestart={goToStart} onPlayLocal={startGame} />;
      case ScreenStep.GAME: return <GameScreen onQuit={goToStart} />;
      default: return <StartScreen onStart={nextStep} />;
    }
  };

  // If we are in Game mode, we render full screen without the wrapper UI
  if (currentStep === ScreenStep.GAME) {
    return (
      <div className="h-screen w-full bg-slate-900 flex justify-center">
         <div className="w-full max-w-md h-full bg-white shadow-2xl relative">
            <GameScreen onQuit={goToStart} />
         </div>
      </div>
    );
  }

  const progress = ((currentStep) / (TOTAL_STEPS - 1)) * 100;

  return (
    <div className="min-h-screen bg-carc-bg text-carc-text flex justify-center overflow-hidden">
      <div className="w-full max-w-md h-screen relative shadow-2xl bg-white flex flex-col">
        
        {/* Header / Progress - Hidden on Start Screen */}
        {currentStep !== ScreenStep.START && (
          <div className="absolute top-0 left-0 w-full z-20 px-6 pt-6 pb-2 bg-gradient-to-b from-white via-white to-transparent">
             <div className="flex justify-between items-center mb-4">
               {currentStep > 0 && (
                 <button onClick={prevStep} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                   <ChevronLeft className="w-6 h-6 text-slate-400" />
                 </button>
               )}
               <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">
                  Paso {currentStep} de {TOTAL_STEPS - 1}
               </span>
               <div className="w-10"></div> {/* Spacer */}
             </div>
             
             <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-carc-text transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
             </div>
          </div>
        )}

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
            <div key={currentStep} className="animate-slide-up h-full">
               {renderScreen()}
            </div>
        </main>

        {/* Footer Navigation - Only for middle screens */}
        {currentStep !== ScreenStep.START && currentStep !== ScreenStep.SUMMARY && (
           <div className="p-6 bg-white/90 backdrop-blur-md border-t border-slate-100 z-20">
              <Button onClick={nextStep} fullWidth>
                Siguiente <ChevronRight className="w-4 h-4" />
              </Button>
           </div>
        )}
      </div>
    </div>
  );
}
