// hooks/usePeer.ts
import { useEffect, useRef, useCallback } from 'react';
import Peer, { DataConnection } from 'peerjs';
import { useGameStore } from '../stores/gameStore';
import { GameMessage, PlayerRole } from '../types/game.types';

export const usePeer = () => {
  const {
    setPeerId,
    setOpponentId,
    setConnectionStatus,
    setErrorMessage,
    role,
    opponentId,
  } = useGameStore();

  const peerRef = useRef<Peer | null>(null);
  const connRef = useRef<DataConnection | null>(null);
  const pendingIdRef = useRef<string | null>(null);

  const sendMessage = useCallback((message: GameMessage) => {
    if (connRef.current && connRef.current.open) {
      connRef.current.send(message);
    }
  }, []);

  const handleData = useCallback((data: unknown) => {
    const message = data as GameMessage;
    window.dispatchEvent(new CustomEvent('game-message', { detail: message }));
  }, []);

  const setupConnection = useCallback((conn: DataConnection) => {
    conn.on('open', () => {
      connRef.current = conn;
      setOpponentId(conn.peer);
      setConnectionStatus('connected');
    });

    conn.on('data', handleData);
    
    conn.on('error', (err) => {
      setErrorMessage(`Connection error: ${err}`);
      setConnectionStatus('error');
    });

    conn.on('close', () => {
      setConnectionStatus('disconnected');
      setOpponentId(null);
    });
  }, [handleData, setConnectionStatus, setErrorMessage, setOpponentId]);

  const connectToPeer = useCallback((id: string) => {
    if (opponentId === id || pendingIdRef.current === id) return;

    if (!peerRef.current || !peerRef.current.open) {
      pendingIdRef.current = id;
      setConnectionStatus('connecting');
      return;
    }
    
    setConnectionStatus('connecting');
    const conn = peerRef.current.connect(id);
    setupConnection(conn);
  }, [setConnectionStatus, setupConnection]);

  useEffect(() => {
    const peer = new Peer();

    peer.on('open', (id) => {
      peerRef.current = peer;
      setPeerId(id);
      
      if (pendingIdRef.current) {
        const conn = peer.connect(pendingIdRef.current);
        setupConnection(conn);
        pendingIdRef.current = null;
      }
    });

    peer.on('connection', (conn) => {
      // Host side receiving connection
      setupConnection(conn);
    });

    peer.on('error', (err) => {
      setErrorMessage(`Peer error: ${err.type}`);
      setConnectionStatus('error');
    });

    return () => {
      peer.destroy();
    };
  }, [handleData, setConnectionStatus, setErrorMessage, setPeerId, setOpponentId]);

  return { sendMessage, connectToPeer };
};
