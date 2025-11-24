
import React from 'react';
import { useGameStore } from '../store';
import { CharacterType } from '../types';
import { Videos } from '../assets';
import { RefreshCw } from 'lucide-react';

export const EndingScreen: React.FC = () => {
  const { selectedCharacter, cooperationScore, resetGame } = useGameStore();

  // Simple logic for determining ending
  // Thresholds: > 25 Good, > 15 Neutral, else Bad (Based on max possible ~35-40)
  
  let endingType: 'GOOD' | 'NEUTRAL' | 'BAD' = 'BAD';
  let endingTitle = "";
  let endingDesc = "";
  
  if (cooperationScore >= 20) {
    endingType = 'GOOD';
  } else if (cooperationScore >= 10) {
    endingType = 'NEUTRAL';
  }

  // Distinct logic for Title, Description AND Video selection
  let videoSrc = "";

  if (selectedCharacter === CharacterType.MALE) {
    if (endingType === 'GOOD') {
      endingTitle = "结局 1：基因共生，自由新生";
      endingDesc = "凯伦与莉娜联手击破共生体 Boss 后，艾拉的特殊基因被优化为广谱抗体。智人与原生人的基因实现融合，你们共同迈向了一个没有隔阂的新世界。";
      videoSrc = Videos.MALE_ENDING_GOOD;
    } else if (endingType === 'NEUTRAL') {
      endingTitle = "结局 2：亲人归位，隔阂仍在";
      endingDesc = "虽然艾拉被救出，但主脑未被完全摧毁。抗体未能广泛传播，智人与原生人的冲突依旧零星爆发。你们在阴影中继续生存。";
      videoSrc = Videos.MALE_ENDING_NEUTRAL;
    } else {
      endingTitle = "结局 3：核心陨落，亲人永隔";
      endingDesc = "为了摧毁主脑，代价是沉重的。艾拉被埋葬在废墟之下，凯伦失去了基因能力，成为了一个普通人，在悔恨中度过余生。";
      videoSrc = Videos.MALE_ENDING_BAD;
    }
  } else {
    if (endingType === 'GOOD') {
      endingTitle = "结局 1：逻辑破晓，平等新生";
      endingDesc = "莉娜成功量产抗体并摧毁主脑。AI 模块被改造为‘基因平等辅助系统’。科技与自然终于达成了平衡，一个新的时代开始了。";
      videoSrc = Videos.FEMALE_ENDING_GOOD;
    } else if (endingType === 'NEUTRAL') {
      endingTitle = "结局 2：抗体现世，信任未建";
      endingDesc = "弟弟得救了，但艾拉被带走，凯伦对你彻底失望。你成为了上层区的英雄，但内心深处知道，你失去了一个真正的盟友。";
      videoSrc = Videos.FEMALE_ENDING_NEUTRAL;
    } else {
      endingTitle = "结局 3：抗体成空，逻辑崩塌";
      endingDesc = "AI 过载导致了悲剧。弟弟离世，凯伦带着仇恨离开。你变成了一个逻辑紊乱的智人，在废墟中不断回放着破碎的记忆。";
      videoSrc = Videos.FEMALE_ENDING_BAD;
    }
  }

  const colorClass = endingType === 'GOOD' ? 'text-green-400' : endingType === 'NEUTRAL' ? 'text-yellow-400' : 'text-red-500';

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center relative overflow-hidden text-center p-8">
      
      {/* Background Video */}
      <div className="absolute inset-0 bg-black">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
      
      <div className="z-10 max-w-3xl animate-fade-in">
        <h1 className={`text-5xl font-bold mb-4 cyber-font ${colorClass} glitch-effect`} data-text={endingTitle}>{endingTitle}</h1>
        <div className="h-1 w-32 mx-auto bg-gray-500 mb-8"></div>
        <p className="text-xl text-gray-200 leading-loose mb-12 font-serif">
          {endingDesc}
        </p>

        <div className="p-4 border border-gray-700 bg-black/50 inline-block rounded mb-8">
          <p className="text-gray-400 text-sm uppercase tracking-widest">Final Cooperation Score</p>
          <p className={`text-3xl font-bold ${colorClass}`}>{cooperationScore}</p>
        </div>

        <br />

        <button 
          onClick={resetGame}
          className="px-8 py-4 bg-white text-black font-bold hover:bg-gray-300 transition-colors flex items-center gap-2 mx-auto rounded"
        >
          <RefreshCw className="w-5 h-5" />
          RESTART SYSTEM
        </button>
      </div>
    </div>
  );
};
