// components/ui/GameHUD.tsx
import React from 'react';
import { useGameStore } from '../../stores/gameStore';
import { GamePhase } from '../../types/game.types';

interface Props {
  onAction: (action: 'shoot') => void;
}

export const GameHUD: React.FC<Props> = ({ onAction }) => {
  const { phase, currentTurn, role, roundsSurvived, connectionStatus } = useGameStore();

  const isMyTurn = phase === GamePhase.PLAYER_TURN;

  return (
    <div className="fixed inset-0 pointer-events-none flex flex-col justify-between p-12 font-mono text-[#e8e8e8]">
      {/* Top Bar - Minimalist Status */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col space-y-1">
          <div className="flex items-center space-x-3">
            <div className={`w-2 h-2 rounded-full ${isMyTurn ? 'bg-crimson animate-pulse shadow-[0_0_8px_#c0392b]' : 'bg-white opacity-20'}`} />
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold">
              {isMyTurn ? 'ACTIVE' : 'WAITING'}
            </span>
          </div>
          <span className="text-[8px] text-gray-600 tracking-[0.2em] uppercase pl-5">
            {isMyTurn ? 'Your decision' : "Opponent's action"}
          </span>
        </div>
        
        <div className="flex flex-col items-end space-y-1">
          <span className="text-[8px] text-gray-700 uppercase tracking-widest">Link: {connectionStatus}</span>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">0.peerjs.com</span>
        </div>
      </div>

      {/* Center - Tension Message */}
      {phase === GamePhase.OPPONENT_TURN && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center opacity-40">
          <p className="text-[10px] text-white uppercase tracking-[0.8em] animate-pulse">The void awaits</p>
        </div>
      )}

      {/* Bottom HUD - Action Focus */}
      <div className="flex flex-col space-y-12 items-center w-full max-w-lg mx-auto mb-4">
        {/* Round Counter - Minimalist */}
        <div className="flex flex-col items-center">
          <div className="h-px w-8 bg-gray-800 mb-4" />
          <span className="text-[10px] text-gray-600 uppercase tracking-[0.5em] mb-2">Round</span>
          <span className="text-4xl font-light tracking-tighter tabular-nums">{roundsSurvived + 1}</span>
        </div>

        {/* Primary Action Button */}
        <div className="w-full flex justify-center pointer-events-auto">
          <button
            onClick={() => onAction('shoot')}
            disabled={!isMyTurn}
            className={`w-full py-8 border transition-all duration-700 group relative overflow-hidden
              ${isMyTurn 
                ? 'border-white/10 hover:border-crimson text-white hover:text-white bg-white/5 hover:bg-crimson' 
                : 'border-white/5 text-gray-700 opacity-20 cursor-not-allowed'
              }`}
          >
            {/* Subtle glow effect on hover */}
            {isMyTurn && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
            <span className="relative z-10 text-xs tracking-[1em] font-bold uppercase pl-[1em]">
              PULL TRIGGER
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
