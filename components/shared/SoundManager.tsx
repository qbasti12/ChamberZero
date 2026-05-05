// components/shared/SoundManager.tsx
import React, { useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../../stores/gameStore';

export const SoundManager: React.FC = () => {
  const { isMuted, phase, lastOutcome } = useGameStore();
  const audioCtx = useRef<AudioContext | null>(null);
  const heartbeatInterval = useRef<any>(null);

  useEffect(() => {
    audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    return () => {
      audioCtx.current?.close();
      if (heartbeatInterval.current) clearInterval(heartbeatInterval.current);
    };
  }, []);

  const playClick = useCallback(() => {
    if (isMuted || !audioCtx.current) return;
    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(600, audioCtx.current.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, audioCtx.current.currentTime + 0.1);
    gain.gain.setValueAtTime(0.05, audioCtx.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.current.destination);
    osc.start();
    osc.stop(audioCtx.current.currentTime + 0.1);
  }, [isMuted]);

  const playGunshot = useCallback(() => {
    if (isMuted || !audioCtx.current) return;
    const bufferSize = audioCtx.current.sampleRate * 2;
    const buffer = audioCtx.current.createBuffer(1, bufferSize, audioCtx.current.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.current.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.current.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, audioCtx.current.currentTime);
    filter.frequency.exponentialRampToValueAtTime(50, audioCtx.current.currentTime + 1.0);
    const gain = audioCtx.current.createGain();
    gain.gain.setValueAtTime(0.8, audioCtx.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 1.5);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.current.destination);
    noise.start();
  }, [isMuted]);

  const playHeartbeat = useCallback(() => {
    if (isMuted || !audioCtx.current) return;
    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, audioCtx.current.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.current.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, audioCtx.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.current.destination);
    osc.start();
    osc.stop(audioCtx.current.currentTime + 0.1);
  }, [isMuted]);

  useEffect(() => {
    if (phase === 'PLAYER_TURN' && !isMuted) {
      heartbeatInterval.current = setInterval(playHeartbeat, 1000);
    } else {
      if (heartbeatInterval.current) clearInterval(heartbeatInterval.current);
    }
    return () => {
      if (heartbeatInterval.current) clearInterval(heartbeatInterval.current);
    };
  }, [phase, isMuted, playHeartbeat]);

  useEffect(() => {
    if (phase === 'RESOLVING') {
      if (lastOutcome === 'empty') playClick();
      else if (lastOutcome === 'bullet') playGunshot();
    }
  }, [phase, lastOutcome, playClick, playGunshot]);

  return null;
};
