// stores/gameStore.ts
import { create } from 'zustand';
import { GameState, GameActions, GamePhase } from '../types/game.types';

const initialState: GameState = {
  phase: GamePhase.LOBBY,
  role: null,
  peerId: null,
  opponentId: null,
  currentTurn: null,
  roundsSurvived: 0,
  totalChambers: 6,
  bulletCount: 1,
  isMuted: false,
  lastOutcome: null,
  winner: null,
  connectionStatus: 'disconnected',
  errorMessage: null,
};

export const useGameStore = create<GameState & GameActions>((set) => ({
  ...initialState,

  setPhase: (phase) => set({ phase }),
  setRole: (role) => set({ role }),
  setPeerId: (id) => set({ peerId: id }),
  setOpponentId: (id) => set({ opponentId: id }),
  setCurrentTurn: (turn) => set({ currentTurn: turn }),
  incrementRounds: () => set((state) => ({ roundsSurvived: state.roundsSurvived + 1 })),
  setGameSettings: (chambers, bullets) => set({ totalChambers: chambers, bulletCount: bullets }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  setLastOutcome: (outcome) => set({ lastOutcome: outcome }),
  setWinner: (winner) => set({ winner }),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setErrorMessage: (msg) => set({ errorMessage: msg }),
  resetGame: () => set((state) => ({
    ...initialState,
    peerId: state.peerId, // Keep peerId
    role: state.role, // Keep role
    opponentId: state.opponentId, // Keep opponent
    isMuted: state.isMuted, // Keep mute preference
    connectionStatus: 'connected',
  })),
}));
