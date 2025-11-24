
import React, { useState } from 'react';
import { useGameStore } from '../store';
import { CharacterType } from '../types';
import { Characters } from '../assets';
import { Shield, Brain } from 'lucide-react';

export const CharacterSelection: React.FC = () => {
  const selectCharacter = useGameStore((state) => state.selectCharacter);
  const [hovered, setHovered] = useState<CharacterType | null>(null);

  return (
    <div className="w-full h-screen flex flex-col md:flex-row relative bg-black overflow-hidden">
      
      {/* Male Side (Left) */}
      <div 
        className={`relative h-1/2 md:h-full transition-all duration-500 ease-in-out cursor-pointer border-b md:border-b-0 md:border-r border-gray-800 group overflow-hidden
          ${hovered === CharacterType.MALE ? 'flex-[2]' : 'flex-1'}
          ${hovered === CharacterType.FEMALE ? 'flex-[0.5] grayscale brightness-50' : ''}
        `}
        onMouseEnter={() => setHovered(CharacterType.MALE)}
        onMouseLeave={() => setHovered(null)}
        onClick={() => selectCharacter(CharacterType.MALE)}
      >
        {/* Background Video for Karen */}
        <div className="absolute inset-0 bg-black">
          <video
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={Characters.MALE_BG_VIDEO}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-green-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
          <div className={`transition-all duration-300 transform ${hovered === CharacterType.MALE ? 'translate-y-0' : 'translate-y-4'}`}>
             <div className="flex items-center gap-3 mb-2 text-green-400">
               <Shield className="w-8 h-8" />
               <span className="font-bold tracking-widest uppercase">Primes Faction</span>
             </div>
             <h2 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase italic cyber-font">Karen</h2>
             <p className={`text-gray-200 text-lg max-w-md transition-opacity duration-300 ${hovered === CharacterType.MALE ? 'opacity-100' : 'opacity-0 md:opacity-70'}`}>
               原生人。基因适应性系统。
               <br/>
               为了拯救被绑架的妹妹，你需要利用不稳定的变异与危险的环境共生。
             </p>
          </div>
        </div>
      </div>

      {/* Female Side (Right) */}
      <div 
        className={`relative h-1/2 md:h-full transition-all duration-500 ease-in-out cursor-pointer group overflow-hidden
          ${hovered === CharacterType.FEMALE ? 'flex-[2]' : 'flex-1'}
          ${hovered === CharacterType.MALE ? 'flex-[0.5] grayscale brightness-50' : ''}
        `}
        onMouseEnter={() => setHovered(CharacterType.FEMALE)}
        onMouseLeave={() => setHovered(null)}
        onClick={() => selectCharacter(CharacterType.FEMALE)}
      >
        {/* Background Video for Lina */}
        <div className="absolute inset-0 bg-black">
          <video
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={Characters.FEMALE_BG_VIDEO}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-blue-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Content */}
        <div className="absolute bottom-0 right-0 p-8 md:p-12 w-full text-right flex flex-col items-end">
          <div className={`transition-all duration-300 transform ${hovered === CharacterType.FEMALE ? 'translate-y-0' : 'translate-y-4'}`}>
             <div className="flex items-center gap-3 mb-2 text-blue-400 justify-end">
               <span className="font-bold tracking-widest uppercase">Optimized Faction</span>
               <Brain className="w-8 h-8" />
             </div>
             <h2 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase italic cyber-font">Lina</h2>
             <p className={`text-gray-200 text-lg max-w-md ml-auto transition-opacity duration-300 ${hovered === CharacterType.FEMALE ? 'opacity-100' : 'opacity-0 md:opacity-70'}`}>
               智人。逻辑优化系统。
               <br/>
               为了拯救患病的弟弟，你必须执行冷酷的指令，利用超级AI计算一切变数。
             </p>
          </div>
        </div>
      </div>

      {/* Divider / VS Text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none mix-blend-difference text-white">
        <span className="text-6xl font-black cyber-font opacity-50">VS</span>
      </div>

    </div>
  );
};
