
export enum CharacterType {
  MALE = 'MALE', // 原生人 凯伦
  FEMALE = 'FEMALE' // 智人 莉娜
}

export enum SceneType {
  INTRO = 'INTRO',
  QUESTION = 'QUESTION',
  OUTRO = 'OUTRO',
  ENDING = 'ENDING'
}

export interface Option {
  id: string;
  text: string;
  type: 'A' | 'B' | 'C';
  description?: string; // Gameplay description (e.g. "Activate Mutation")
  imageUrl: string; // Placeholder URL
  effect: {
    energyCost: number;
    healthCost: number;
    cooperationScore: number; // Used for ending calculation
    affinityChange?: number;
  };
  nextSceneId?: string; // For complex branching, simplified here to flow linear
}

export interface Question {
  id: string;
  title: string;
  description: string;
  imageUrl: string; // Placeholder URL
  options: Option[];
}

export interface Level {
  id: number;
  title: string;
  introText: string;
  introVideo: string; // Changed from introImage to introVideo
  questions: Question[];
  outroText: string;
}

export interface StoryData {
  [CharacterType.MALE]: Level[];
  [CharacterType.FEMALE]: Level[];
}

export interface GameState {
  currentScreen: 'MENU' | 'CHARACTER_SELECT' | 'GAME' | 'LEVEL_TRANSITION' | 'ENDING';
  selectedCharacter: CharacterType | null;
  currentLevelIndex: number; // 0-4
  currentQuestionIndex: number; // 0-2
  
  // Stats
  health: number;
  energy: number; // Gene Energy or Computing Power
  cooperationScore: number; // Determines ending
  
  // History
  history: string[]; // Log of choices
  
  // Actions
  goToCharacterSelect: () => void;
  selectCharacter: (char: CharacterType) => void;
  startGame: () => void;
  makeChoice: (option: Option) => void;
  nextLevel: () => void;
  resetGame: () => void;
}
