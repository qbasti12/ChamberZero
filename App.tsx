// App.tsx
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useSearchParams } from 'react-router-dom';
import { useGameStore } from './stores/gameStore';
import { usePeer } from './hooks/usePeer';
import { useGameLogic } from './hooks/useGameLogic';
import { GameScene } from './components/game/GameScene';
import { GameHUD } from './components/ui/GameHUD';
import { GameOver } from './components/ui/GameOver';
import { WaitingOverlay } from './components/ui/WaitingOverlay';
import { HostLobby } from './components/lobby/HostLobby';
import { JoinLobby } from './components/lobby/JoinLobby';
import { SoundManager } from './components/shared/SoundManager';
import { GamePhase } from './types/game.types';

const GameContainer = () => {
  const [searchParams] = useSearchParams();
  const { 
    phase, 
    role, 
    setRole, 
    connectionStatus, 
    opponentId,
    setPeerId
  } = useGameStore();
  
  const { sendMessage, connectToPeer } = usePeer();
  const { startGame, handleAction } = useGameLogic(sendMessage);

  useEffect(() => {
    const roomId = searchParams.get('room');
    if (roomId) {
      setRole('client');
      connectToPeer(roomId);
    } else {
      setRole('host');
    }
  }, [searchParams, setRole, connectToPeer]);

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden">
      <SoundManager />
      
      {/* 3D Scene Layer - Always on, but potentially dimmed in Lobby */}
      <div className={`fixed inset-0 transition-opacity duration-1000 ${phase === GamePhase.LOBBY ? 'opacity-30' : 'opacity-100'}`}>
        <GameScene />
      </div>

      {/* UI Layer */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <div className="pointer-events-auto w-full h-full">
          {phase === GamePhase.LOBBY && (
            <div className="flex items-center justify-center h-full">
              {role === 'host' ? (
                opponentId ? (
                  <HostLobby onStart={startGame} />
                ) : (
                  <WaitingOverlay />
                )
              ) : (
                <JoinLobby />
              )}
            </div>
          )}

          {(phase === GamePhase.PLAYER_TURN || phase === GamePhase.OPPONENT_TURN || phase === GamePhase.RESOLVING) && (
            <GameHUD onAction={handleAction} />
          )}

          {phase === GamePhase.GAME_OVER && <GameOver />}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GameContainer />} />
      </Routes>
    </Router>
  );
}

export default App;
