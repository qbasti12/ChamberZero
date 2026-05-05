// types/game.types.ts

export enum GamePhase {
  LOBBY = "LOBBY",
  LOADING_BULLET = "LOADING_BULLET",
  SPINNING = "SPINNING",
  PLAYER_TURN = "PLAYER_TURN",
  OPPONENT_TURN = "OPPONENT_TURN",
  RESOLVING = "RESOLVING",
  GAME_OVER = "GAME_OVER"
}

export type PlayerRole = "host" | "client";

export type Outcome = "empty" | "bullet";

export type GameMessage =
  | { type: "GAME_START"; totalChambers: number; bulletCount: number }
  | { type: "TURN_UPDATE"; currentPlayer: PlayerRole }
  | { type: "ACTION"; action: "shoot" | "pass" }
  | { type: "RESULT"; outcome: Outcome; nextPlayer: PlayerRole | null }
  | { type: "GAME_OVER"; winner: PlayerRole }
  | { type: "SYNC_PHASE"; phase: GamePhase };

export interface GameState {
  phase: GamePhase;
  role: PlayerRole | null;
  peerId: string | null;
  opponentId: string | null;
  currentTurn: PlayerRole | null;
  roundsSurvived: number;
  totalChambers: number;
  bulletCount: number;
  isMuted: boolean;
  lastOutcome: Outcome | null;
  winner: PlayerRole | null;
  connectionStatus: "disconnected" | "connecting" | "connected" | "error";
  errorMessage: string | null;
}

export interface GameActions {
  setPhase: (phase: GamePhase) => void;
  setRole: (role: PlayerRole) => void;
  setPeerId: (id: string) => void;
  setOpponentId: (id: string | null) => void;
  setCurrentTurn: (turn: PlayerRole) => void;
  incrementRounds: () => void;
  setGameSettings: (chambers: number, bullets: number) => void;
  toggleMute: () => void;
  setLastOutcome: (outcome: Outcome | null) => void;
  setWinner: (winner: PlayerRole | null) => void;
  setConnectionStatus: (status: GameState["connectionStatus"]) => void;
  setErrorMessage: (msg: string | null) => void;
  resetGame: () => void;
}
