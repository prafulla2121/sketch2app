```tsx{path=src/types.ts}
export interface ColorSwatch {
  id: string;
  hex: string;
  locked: boolean;
  name: string;
}

export type ColorMode = 'random' | 'pastel' | 'neon' | 'earthy' | 'monochrome';

export interface SavedPalette {
  id: string;
  name: string;
  colors: string[];
  createdAt: string;
}
```