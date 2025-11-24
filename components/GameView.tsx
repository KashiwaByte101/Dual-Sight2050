import React from 'react';
import { useGameStore } from '../store';
import { STORY_DATA } from '../data/story';
import { CharacterType } from '../types';
import { Activity, Zap, Brain, Shield } from 'lucide-react';

export const GameView: React.FC = () => {
  const { 
    selectedCharacter, 
    currentLevelIndex, 
    currentQuestionIndex, 
    health, 
    energy, 
    makeChoice 
  } = useGameStore();

  const [hoveredOptionImage, setHoveredOptionImage] = React.useState<string | null>(null);

  const level = STORY_DATA[selectedCharacter!][currentLevelIndex];
  const question = level.questions[currentQuestionIndex];

  // Determine styles based on character
  const isMale = selectedCharacter === CharacterType.MALE;
  const primaryColor = isMale ? 'text-green-400' : 'text-blue-400';
  const borderColor = isMale ? 'border-green-500' : 'border-blue-500';
  const bgGradient = isMale ? 'from-green-900/20' : 'from-blue-900/20';
  const energyIcon = isMale ? <Activity className="w-4 h-4" /> : <Brain className="w-4 h-4" />;
  const energyLabel = isMale ? 'GENE ENERGY' : 'LOGIC POWER';

  return (
    <div className="w-full h-screen relative bg-slate-900 overflow-hidden text-gray-200 select-none">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${hoveredOptionImage || question.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* HUD / Stats Bar */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex gap-8">
          {/* Health */}
          <div className="flex flex-col gap-1 w-48">
            <div className="flex justify-between text-xs text-red-400 font-bold tracking-wider">
              <span>VITALITY</span>
              <span>{health}%</span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded-sm overflow-hidden">
              <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${health}%` }} />
            </div>
          </div>

          {/* Energy */}
          <div className="flex flex-col gap-1 w-48">
            <div className={`flex justify-between text-xs ${primaryColor} font-bold tracking-wider`}>
              <span>{energyLabel}</span>
              <span>{energy}%</span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded-sm overflow-hidden">
              <div className={`h-full transition-all duration-500 ${isMale ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${energy}%` }} />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-3xl cyber-font text-white tracking-widest">LEVEL 0{level.id}</span>
          <span className="text-xs text-gray-400 uppercase">{level.title}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        {/* Interactive area is actually below, this is just layout centering */}
      </div>

      {/* Bottom Interface */}
      <div className="absolute bottom-0 w-full p-6 pb-8 z-20 flex flex-col md:flex-row gap-6 items-end bg-gradient-to-t from-black/60 via-black/30 to-transparent pt-20">
        
        {/* Dialog Box */}
        <div className={`flex-1 border-l-4 ${borderColor} bg-slate-950/0 backdrop-blur-sm p-6 min-h-[160px] animate-slide-up`}>
          <div className="mb-2 flex items-center gap-2">
             <span className={`text-xs font-bold px-2 py-1 bg-gray-800 ${primaryColor} rounded uppercase`}>
               Mission Status: Active
             </span>
             <h3 className="text-xl font-bold text-white">{question.title}</h3>
          </div>
          <p className="text-lg leading-relaxed text-gray-200">
            {question.description}
          </p>
        </div>

        {/* Choices Panel */}
        <div className="w-full md:w-1/3 flex flex-col gap-3 pointer-events-auto">
          {question.options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                makeChoice(opt);
                setHoveredOptionImage(null);
              }}
              onMouseEnter={() => setHoveredOptionImage(opt.imageUrl || null)}
              onMouseLeave={() => setHoveredOptionImage(null)}
              className={`relative group overflow-hidden p-4 text-left border border-gray-600 hover:${borderColor} bg-slate-900/0 transition-all duration-200 hover:translate-x-2`}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-200 ${isMale ? 'bg-green-600 group-hover:bg-green-400' : 'bg-blue-600 group-hover:bg-blue-400'}`} />
              
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {opt.type}. {opt.text}
                </span>
                {/* Cost Indicator */}
                {(opt.effect.energyCost > 0 || opt.effect.healthCost > 0) && (
                  <div className="flex gap-2 text-xs opacity-70">
                    {opt.effect.energyCost > 0 && (
                      <span className="flex items-center gap-1 text-yellow-400">
                        {energyIcon} -{opt.effect.energyCost}
                      </span>
                    )}
                    {opt.effect.healthCost > 0 && (
                      <span className="flex items-center gap-1 text-red-400">
                        <Shield className="w-3 h-3" /> -{opt.effect.healthCost}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-400 pl-4">{opt.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};