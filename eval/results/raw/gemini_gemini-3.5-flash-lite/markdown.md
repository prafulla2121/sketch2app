```tsx{path=src/types/markdown.ts}
export interface DocumentItem {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
  category: string;
}

export type ViewMode = 'split' | 'edit' | 'preview';
```