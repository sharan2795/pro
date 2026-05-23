export type CatState = 'sit' | 'loaf' | 'sleep' | 'biscuits' | 'groom';

export interface Frame {
  rows: string[];
}

export interface StateConfig {
  frames: Frame[];
  frameDurationMs: number;
  label: string;
  emoji: string;
}
