
export interface GameStage {
  level: number;
  description: string;
  words: string[];
}

export interface GameSet {
  id: number;
  title: string;
  stages: GameStage[];
}

export enum GameStatus {
  IDLE = 'IDLE',
  COUNTDOWN = 'COUNTDOWN',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED'
}
