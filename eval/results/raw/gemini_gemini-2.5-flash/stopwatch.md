```tsx{path=src/types.ts}
export interface Lap {
  id: number;
  lapNumber: number;
  totalTime: number; // in milliseconds
  splitTime: number; // time since last lap in milliseconds
}

export type StopwatchMode = 'stopwatch' | 'timer';
```