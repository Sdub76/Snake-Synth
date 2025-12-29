export interface Coordinate {
  x: number;
  y: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  seed: number; // Used for procedural generation
  waveType: 'sawtooth' | 'square' | 'triangle' | 'sine';
}
