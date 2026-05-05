// components/ui/GameOver.tsx
import React from 'react';
import { useGameStore } from '../../stores/gameStore';

export const GameOver: React.FC = () => {
  const { winner, role, roundsSurvived, resetGame } = useGameStore();

  const isWinner = winner === role;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-90 animate-fade-in p-8 text-center">
      <h1 className="text-6xl md:text-8xl font-serif mb-4 text-[#e8e8e8] italic tracking-tighter">
        {isWinner ? 'YOU SURVIVED' : 'ELIMINATED'}
      </h1>
      
      <p className="font-mono text-sm uppercase tracking-[0.5em] text-gray-500 mb-12">
        Game Concluded
      </p>

      <div className="grid grid-cols-2 gap-12 mb-16 max-w-md w-full border-y border-gray-900 py-8">
        <div className="flex flex-col">
          <span className="font-mono text-[10px] text-gray-600 uppercase mb-2">Outcome</span>
          <span className={`font-mono text-xl ${isWinner ? 'text-green-500' : 'text-crimson'}`}>
            {isWinner ? 'VICTORY' : 'DEFEAT'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-[10px] text-gray-600 uppercase mb-2">Rounds</span>
          <span className="font-mono text-xl text-white">{roundsSurvived}</span>
        </div>
      </div>

      <button
        onClick={resetGame}
        className="group relative px-12 py-4 border border-[#e8e8e8] text-[#e8e8e8] hover:bg-[#e8e8e8] hover:text-black transition-all duration-500"
      >
        <span className="relative z-10 font-mono text-sm tracking-[0.3em] uppercase">Return to Table</span>
      </button>
    </div>
  );
};
