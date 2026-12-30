```tsx{path=src/types/palette.ts}
export interface Swatch {
  id: string;
  hex: string;
  locked: boolean;
  name?: string;
}

export interface SavedPalette {
  id: string;
  name: string;
  colors: string[];
  createdAt: string;
}

export type PaletteMode = 'harmony' | 'sunset' | 'forest' | 'neon' | 'pastel' | 'monochrome' | 'random';
```