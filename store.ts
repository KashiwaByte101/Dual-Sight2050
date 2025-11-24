
import { create } from 'zustand';
import { CharacterType, GameState, Option, StoryData } from './types';
import { STORY_DATA } from './data/story';
import { audioController } from './utils/audio';

interface GameStore extends GameState {}

export const useGameStore = create<GameStore>((set, get) => ({
  currentScreen: 'MENU',
  selectedCharacter: null,
  currentLevelIndex: 0,
  currentQuestionIndex: 0,
  health: 100,
  energy: 100,
  cooperationScore: 0,
  history: [],

  goToCharacterSelect: () => {
    audioController.playClick();
    // Start Normal/Intro BGM for selection screen
    set({ currentScreen: 'CHARACTER_SELECT' });
  },

  selectCharacter: (char) => {
    // Play characteristic sound on selection
    if (char === CharacterType.MALE) {
      audioController.playMutation();
    } else {
      audioController.playTargetLock();
    }

    // Start CHASE BGM for Level 1 (index 0)
    audioController.startChaseBGM();

    set({ 
      selectedCharacter: char,
      health: 100,
      energy: 100,
      cooperationScore: 0,
      currentLevelIndex: 0,
      currentQuestionIndex: 0,
      history: [],
      currentScreen: 'LEVEL_TRANSITION' // Start with transition/intro
    });
  },

  startGame: () => {
    audioController.playClick();
    set({
      currentScreen: 'GAME'
    });
  },

  makeChoice: (option: Option) => {
    const { health, energy, cooperationScore, history, currentQuestionIndex, currentLevelIndex, selectedCharacter } = get();
    
    // --- AUDIO TRIGGER LOGIC ---
    const text = (option.text + (option.description || '')).toLowerCase();
    
    if (selectedCharacter === CharacterType.MALE) {
      // Mutation: Active changes, bio interaction, climbing, resonance
      if (/突变|吸附|攀爬|共鸣|听觉|驯服|提取|隐蔽/.test(text)) {
        audioController.playMutation();
      } 
      // Adaptation: Defense, resistance, survival, shielding
      else if (/抗性|免疫|适应|躲|洁净|避开|防护/.test(text)) {
        audioController.playAdaptation();
      } 
      // Compensation: High cost, damage, aggression, healing self through pain
      else if (/代偿|反噬|牺牲|强行|冲击|击杀|输出|愈合/.test(text)) {
        audioController.playCompensation();
      } else {
        audioController.playMutation(); // Fallback Male SFX
      }
    } else if (selectedCharacter === CharacterType.FEMALE) {
      // Target Lock: Aggressive, combat, focus, locking on
      if (/锁定|识别|精准|击杀|威慑|武力|抓捕|执行/.test(text)) {
        audioController.playTargetLock();
      } 
      // Analysis: Info gathering, planning, thinking
      else if (/分析|规划|监测|推导|查询|监听|伪装|逻辑|假线索/.test(text)) {
        audioController.playAnalysis();
      } 
      // Optimization: Tech improvement, hacking, connecting
      else if (/优化|升级|连接|破解|录音|网络|关闭/.test(text)) {
        audioController.playOptimization();
      } else {
        audioController.playAnalysis(); // Fallback Female SFX
      }
    }
    // ---------------------------

    const newHealth = Math.max(0, health - option.effect.healthCost);
    const newEnergy = Math.max(0, energy - option.effect.energyCost);
    const newScore = cooperationScore + option.effect.cooperationScore;
    const newHistory = [...history, option.text];

    // Check if level is finished
    const currentStory = STORY_DATA[selectedCharacter!];
    const currentLevel = currentStory[currentLevelIndex];
    
    if (currentQuestionIndex < currentLevel.questions.length - 1) {
      // Next question
      set({
        health: newHealth,
        energy: newEnergy,
        cooperationScore: newScore,
        history: newHistory,
        currentQuestionIndex: currentQuestionIndex + 1
      });
    } else {
      // End of Level
      if (currentLevelIndex < currentStory.length - 1) {
        const nextLevelIndex = currentLevelIndex + 1;
        
        // Handle BGM Transitions based on Level
        if (nextLevelIndex === 1) {
          // Level 2: Slow down to Normal BGM (Exploration)
          audioController.startBGM();
        } else if (nextLevelIndex === 4) {
          // Level 5: Boss Battle
          audioController.startBossBGM();
        }

        // Transition to next level
        set({
           health: Math.min(100, newHealth + 20), // Heal a bit between levels
           energy: Math.min(100, newEnergy + 30), // Restore energy
           cooperationScore: newScore,
           history: newHistory,
           currentScreen: 'LEVEL_TRANSITION',
           currentLevelIndex: nextLevelIndex,
           currentQuestionIndex: 0
        });
      } else {
        // End of Game
        set({
          health: newHealth,
          energy: newEnergy,
          cooperationScore: newScore,
          history: newHistory,
          currentScreen: 'ENDING'
        });
      }
    }
  },

  nextLevel: () => {
    set({ currentScreen: 'GAME' });
  },

  resetGame: () => {
    audioController.playClick();
    audioController.startBGM(); // Reset BGM to normal for menu
    set({
      currentScreen: 'MENU',
      selectedCharacter: null,
      currentLevelIndex: 0,
      currentQuestionIndex: 0,
      health: 100,
      energy: 100,
      cooperationScore: 0,
      history: []
    });
  }
}));
