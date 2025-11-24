
import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store';
import { STORY_DATA } from '../data/story';
import { ArrowRight } from 'lucide-react';

export const LevelTransition: React.FC = () => {
  const { selectedCharacter, currentLevelIndex, startGame } = useGameStore();
  const level = STORY_DATA[selectedCharacter!][currentLevelIndex];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full h-screen flex items-center justify-center relative bg-black overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 bg-black">
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] opacity-40`}
          src={level.introVideo}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      
      <div className={`z-10 max-w-3xl p-8 bg-slate-950/0 border border-cyan-500/30 transform transition-all duration-1000 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-4xl font-bold text-cyan-500 cyber-font">LEVEL {level.id}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-500 to-transparent"></div>
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-6">{level.title}</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-8 font-serif">
          {level.introText}
        </p>

        <button 
          onClick={startGame}
          className="group flex items-center gap-2 px-6 py-3 bg-cyan-900/50 hover:bg-cyan-600 text-cyan-100 border border-cyan-500 transition-all duration-300 uppercase tracking-wider"
        >
          开始行动
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
