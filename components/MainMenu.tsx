import React, { useEffect } from 'react';
import { useGameStore } from '../store';
import { Backgrounds } from '../assets';
import { ArrowRight, Cpu, Dna } from 'lucide-react';
import { audioController } from '../utils/audio';

export const MainMenu: React.FC = () => {
  const goToCharacterSelect = useGameStore((state) => state.goToCharacterSelect);

  useEffect(() => {
    audioController.startBGM();
  }, []);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-cover bg-center relative overflow-hidden"
         style={{ backgroundImage: `url(${Backgrounds.MENU})` }}>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="z-10 text-center space-y-8 animate-fade-in px-6 max-w-4xl">
        
        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-6xl md:text-8xl font-bold cyber-font text-cyan-400 tracking-widest glitch-effect leading-tight" data-text="GENE & LOGIC">
            Dual Sight 2050: Wither & Bloom
          </h1>
          <h2 className="text-2xl md:text-3xl text-pink-500 font-light tracking-[0.5em] uppercase border-b border-pink-500/30 pb-4 inline-block">
            双生视界2050：枯萎与新生
          </h2>
        </div>

        {/* World Building Text */}
        <div className="bg-slate-900/80 border border-cyan-500/30 p-8 rounded-sm backdrop-blur-md text-left shadow-2xl shadow-cyan-900/20">
           <div className="flex justify-between items-center mb-4 opacity-50">
             <Dna className="w-6 h-6 text-green-400" />
             <span className="text-xs tracking-widest font-mono">SYSTEM_BOOT_SEQUENCE // YEAR 2150</span>
             <Cpu className="w-6 h-6 text-blue-400" />
           </div>
           <p className="text-gray-300 text-lg leading-relaxed font-serif mb-4">
             在2050年，人类社会分化成了智人和原生人两类人群，经过基因改造的<span className="text-blue-400 font-bold">智人</span>基因构成极其单一，面对针对性制造的生物武器脆弱不堪。而<span className="text-green-400 font-bold">原生人</span>因其丰富的原始基因，成为了唯一的抗体来源。
           </p>
           <p className="text-gray-300 text-lg leading-relaxed font-serif">
             智人掌权者为了延续统治,接入了AI大脑成为了共生体，共生体为了达到奴役人类的目的，人为地制造了智人和原生人间矛盾，并且酝酿着一个惊天的阴谋...
             当<span className="text-white font-bold">基因适应性</span>遇见<span className="text-white font-bold">绝对逻辑</span>，你将选择哪一种力量来拯救挚爱？
           </p>
        </div>

        {/* Start Button */}
        <button 
          onClick={goToCharacterSelect}
          className="group relative px-12 py-4 bg-transparent overflow-hidden rounded-none border-2 border-cyan-500 text-cyan-400 font-bold text-xl tracking-widest hover:text-black transition-colors duration-300 mt-8"
        >
          <div className="absolute inset-0 w-0 bg-cyan-500 transition-all duration-[250ms] ease-out group-hover:w-full opacity-100"></div>
          <span className="relative flex items-center gap-3">
            START GAME <ArrowRight className="w-5 h-5" />
          </span>
        </button>

      </div>
      
      {/* Decorative Footer */}
      <div className="absolute bottom-8 text-xs text-gray-600 tracking-widest font-mono">
        <p>SYSTEM VERSION 3.0.1 // CONNECTED TO NEURAL LINK</p>
      </div>
    </div>
  );
};