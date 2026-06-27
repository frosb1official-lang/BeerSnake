export interface Coordinate {
    x: number,
    y: number
}

export const Direction = {
    Right: 0,
    Left: 1,
    Up: 2,
    Down: 3
} as const;

export type Direction = typeof Direction[keyof typeof Direction];

