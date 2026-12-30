```tsx{path=src/types.ts}
export interface Habit {
  id: string;
  name: string;
  category: string;
  iconName: string;
  color: string;
  targetPerWeek: number;
}

export interface HabitLog {
  // Key format: "habitId-YYYY-MM-DD" -> boolean
  [key: string]: boolean;
}

export type ViewMode = 'grid' | 'analytics';
```