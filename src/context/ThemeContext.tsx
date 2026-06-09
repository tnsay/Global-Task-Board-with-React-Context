
import { createContext } from 'react';

// 1. Define the shape of our context
export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// 2. Create the context with a default value
// We cast it as ThemeContextType to ensure type safety
export const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
});