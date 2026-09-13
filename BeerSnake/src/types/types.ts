export interface Coordinate {
  x: number;
  y: number;
}

export interface Reset {
  handleResetGame: () => void;
}

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

