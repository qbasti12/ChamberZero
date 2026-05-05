// components/lobby/JoinLobby.tsx
import React, { useEffect } from 'react';
import { useGameStore } from '../../stores/gameStore';

export const JoinLobby: React.FC = () => {
  const { connectionStatus, errorMessage } = useGameStore();

  return (
    <div className="flex flex-col items-center justify-center space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-7xl font-serif italic text-white tracking-tighter">CHAMBER ZERO</h1>
        <p className="font-mono text-xs text-gray-500 uppercase tracking-[0.4em]">Client Connection</p>
      </div>

      <div className="w-full max-w-xs space-y-8 text-center">
        {connectionStatus === 'connecting' && (
          <div className="space-y-4">
            <div className="w-8 h-8 border-t-2 border-white rounded-full animate-spin mx-auto" />
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Establishing Secure Link...</p>
          </div>
        )}

        {connectionStatus === 'error' && (
          <div className="space-y-4">
            <p className="font-mono text-xs text-crimson uppercase">{errorMessage || 'Connection Failed'}</p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full py-3 border border-crimson text-crimson font-mono text-[10px] uppercase tracking-widest"
            >
              Retry Connection
            </button>
          </div>
        )}

        {connectionStatus === 'connected' && (
          <div className="space-y-4">
            <p className="font-mono text-[10px] text-green-500 uppercase tracking-[0.3em] animate-pulse">Connection Established</p>
            <p className="font-mono text-[10px] text-gray-600 uppercase">Waiting for host to start...</p>
          </div>
        )}
      </div>
    </div>
  );
};
