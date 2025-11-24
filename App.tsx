import React from 'react';
import { useGameStore } from './store';
import { MainMenu } from './components/MainMenu';
import { CharacterSelection } from './components/CharacterSelection';
import { LevelTransition } from './components/LevelTransition';
import { GameView } from './components/GameView';
import { EndingScreen } from './components/EndingScreen';

const App: React.FC = () => {
  const currentScreen = useGameStore((state) => state.currentScreen);

  return (
    <div className="w-full min-h-screen bg-slate-950 text-white font-sans">
      {currentScreen === 'MENU' && <MainMenu />}
      {currentScreen === 'CHARACTER_SELECT' && <CharacterSelection />}
      {currentScreen === 'LEVEL_TRANSITION' && <LevelTransition />}
      {currentScreen === 'GAME' && <GameView />}
      {currentScreen === 'ENDING' && <EndingScreen />}
    </div>
  );
};

export default App;