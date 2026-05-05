// components/lobby/HostLobby.tsx
import React from 'react';
import { useGameStore } from '../../stores/gameStore';

interface Props {
  onStart: () => void;
}

export const HostLobby: React.FC<Props> = ({ onStart }) => {
  const { connectionStatus, opponentId } = useGameStore();

  return (
    <div className="flex flex-col items-center justify-center space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-7xl font-serif italic text-white tracking-tighter">CHAMBER ZERO</h1>
        <p className="font-mono text-xs text-gray-500 uppercase tracking-[0.4em]">Host Perspective</p>
      </div>

      <div className="w-full max-w-xs space-y-6">
        <div className="border border-gray-900 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[10px] text-gray-600 uppercase">Opponent</span>
            <span className={`font-mono text-[10px] ${opponentId ? 'text-green-500' : 'text-crimson'}`}>
              {opponentId ? 'READY' : 'WAITING'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-mono text-[10px] text-gray-600 uppercase">Rules</span>
            <span className="font-mono text-[10px] text-white">6 CHAMBERS / 1 LIVE</span>
          </div>
        </div>

        <button
          disabled={!opponentId}
          onClick={onStart}
          className={`w-full py-4 font-mono text-sm tracking-[0.3em] uppercase transition-all duration-500 border
            ${opponentId 
              ? 'border-white text-white hover:bg-white hover:text-black' 
              : 'border-gray-900 text-gray-800 cursor-not-allowed'
            }`}
        >
          BEGIN MATCH
        </button>
      </div>
    </div>
  );
};
