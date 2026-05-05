// components/ui/WaitingOverlay.tsx
import React from 'react';
import { useGameStore } from '../../stores/gameStore';

export const WaitingOverlay: React.FC = () => {
  const { peerId } = useGameStore();
  
  const shareUrl = `${window.location.origin}${window.location.pathname}#/?room=${peerId}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#020202] p-8 text-[#e8e8e8]">
      <div className="max-w-md w-full text-center space-y-16">
        <div className="space-y-4">
          <h2 className="text-5xl font-serif italic tracking-tighter">CHAMBER ZERO</h2>
          <div className="h-px w-12 bg-crimson mx-auto opacity-50" />
        </div>
        
        <div className="space-y-8">
          <p className="font-mono text-[10px] text-gray-500 uppercase tracking-[0.6em]">Inviting Opponent</p>
          <div className="relative group">
            <input 
              readOnly 
              value={shareUrl}
              className="w-full bg-black/50 border border-white/5 text-gray-500 font-mono text-[10px] p-5 tracking-widest focus:outline-none transition-all group-hover:border-white/10"
            />
            <button 
              onClick={copyToClipboard}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-600 hover:text-white transition-colors tracking-widest"
            >
              COPY
            </button>
          </div>
          <p className="font-mono text-[9px] text-gray-700 uppercase tracking-[0.2em]">Share this link to begin the descent</p>
        </div>

        <div className="pt-8">
          <div className="w-1 h-12 bg-gradient-to-b from-crimson to-transparent mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};
