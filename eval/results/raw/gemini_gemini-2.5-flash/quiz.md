```tsx{path=src/types/quiz.ts}
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  funFact: string;
}

export type QuizState = 'welcome' | 'playing' | 'result';
```