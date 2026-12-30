```tsx{path=src/types.ts}
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}

export type QuizState = 'welcome' | 'playing' | 'result';
```