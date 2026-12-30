```tsx{path=src/types/game.ts}
export interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ScoreEntry {
  id: string;
  name: string;
  moves: number;
  time: number; // in seconds
  date: string;
}
```