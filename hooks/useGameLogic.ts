// hooks/useGameLogic.ts
import { useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../stores/gameStore';
import { GamePhase, GameMessage, Outcome, PlayerRole } from '../types/game.types';

export const useGameLogic = (sendMessage: (msg: GameMessage) => void) => {
  const {
    phase,
    role,
    currentTurn,
    totalChambers,
    bulletCount,
    setGameSettings,
    setPhase,
    setCurrentTurn,
    setLastOutcome,
    setWinner,
    incrementRounds,
  } = useGameStore();

  const chamberRef = useRef<Outcome[]>([]);

  const initializeChamber = useCallback(() => {
    const total = totalChambers;
    const bullets = bulletCount;
    const chambers: Outcome[] = new Array(total).fill('empty');
    
    // Randomly place bullet
    const bulletIndex = Math.floor(Math.random() * total);
    chambers[bulletIndex] = 'bullet';
    chamberRef.current = chambers;
  }, [totalChambers, bulletCount]);

  const spinChamber = useCallback(() => {
    for (let i = chamberRef.current.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chamberRef.current[i], chamberRef.current[j]] = [chamberRef.current[j], chamberRef.current[i]];
    }
  }, []);

  const handleShoot = useCallback(() => {
    if (role !== 'host') return;

    const outcome = chamberRef.current.shift() || 'empty';
    const nextPlayer: PlayerRole = currentTurn === 'host' ? 'client' : 'host';

    if (outcome === 'bullet') {
      const winner = currentTurn === 'host' ? 'client' : 'host';
      sendMessage({ type: 'RESULT', outcome: 'bullet', nextPlayer: null });
      sendMessage({ type: 'GAME_OVER', winner });
      setLastOutcome('bullet');
      setWinner(winner);
      setPhase(GamePhase.RESOLVING);
    } else {
      sendMessage({ type: 'RESULT', outcome: 'empty', nextPlayer });
      setLastOutcome('empty');
      setCurrentTurn(nextPlayer);
      setPhase(GamePhase.RESOLVING);
      incrementRounds();
    }
  }, [role, currentTurn, sendMessage, setLastOutcome, setWinner, setPhase, setCurrentTurn, incrementRounds]);

  const handleAction = useCallback((action: 'shoot') => {
    if (action === 'shoot') {
      if (role === 'host') {
        handleShoot();
      } else {
        sendMessage({ type: 'ACTION', action: 'shoot' });
      }
    }
  }, [role, handleShoot, sendMessage]);

  useEffect(() => {
    const handleMessage = (event: Event) => {
      const msg = (event as CustomEvent).detail as GameMessage;

      switch (msg.type) {
        case 'GAME_START':
          setGameSettings(msg.totalChambers, msg.bulletCount);
          setCurrentTurn('host'); // Host always starts for simplicity
          setPhase(GamePhase.LOADING_BULLET);
          break;
        case 'TURN_UPDATE':
          setCurrentTurn(msg.currentPlayer);
          setPhase(msg.currentPlayer === role ? GamePhase.PLAYER_TURN : GamePhase.OPPONENT_TURN);
          break;
        case 'ACTION':
          if (role === 'host') {
            if (msg.action === 'shoot') handleShoot();
            else {
              const next: PlayerRole = 'host';
              setCurrentTurn(next);
              setPhase(GamePhase.PLAYER_TURN);
              sendMessage({ type: 'TURN_UPDATE', currentPlayer: next });
            }
          }
          break;
        case 'RESULT':
          setLastOutcome(msg.outcome);
          setPhase(GamePhase.RESOLVING);
          if (msg.nextPlayer) {
             setCurrentTurn(msg.nextPlayer);
             incrementRounds();
          }
          break;
        case 'GAME_OVER':
          setWinner(msg.winner);
          break;
        case 'SYNC_PHASE':
          setPhase(msg.phase);
          break;
      }
    };

    window.addEventListener('game-message', handleMessage);
    return () => window.removeEventListener('game-message', handleMessage);
  }, [role, setGameSettings, setPhase, setCurrentTurn, setLastOutcome, setWinner, incrementRounds, handleShoot, sendMessage]);

  const startGame = useCallback(() => {
    if (role !== 'host') return;
    initializeChamber();
    setCurrentTurn('host');
    sendMessage({ type: 'GAME_START', totalChambers: totalChambers, bulletCount: bulletCount });
    setPhase(GamePhase.LOADING_BULLET);
  }, [role, initializeChamber, totalChambers, bulletCount, sendMessage, setCurrentTurn, setPhase]);

  return { startGame, handleAction, spinChamber };
};
