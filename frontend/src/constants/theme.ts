import { Platform } from 'react-native';
import '@/global.css';

// 1. Unified Light and Dark Theme Setup
export const Colors = {
  light: {
    // Boilerplate defaults
    text: '#1C1C1E',
    background: '#FCFCFC',
    backgroundElement: '#F4F5F7',
    backgroundSelected: '#E8EEF2',
    textSecondary: '#60646C',

    // Your custom aesthetic palette mapped to light mode
    primary: '#2E3A59',      // Deep Slate Blue
    secondary: '#E8EEF2',    // Soft Ice
    tertiary: '#FFFFFF',     // Clean White for cards
    neutral: '#C4C7C8',      // Borders
  },
  dark: {
    // Boilerplate defaults
    text: '#FCFCFC',
    background: '#121214',
    backgroundElement: '#1C1C1E',
    backgroundSelected: '#2E3A59',
    textSecondary: '#B0B4BA',

    // Dark-mode counterparts for your custom palette
    primary: '#E8EEF2',      // Soft Ice becomes primary in dark mode
    secondary: '#2E3A59',    // Slate blue becomes secondary/background
    tertiary: '#1A1A1C',     // Dark cards
    neutral: '#444749',      // Dark borders
  },
} as const;

// 2. TypeScript Types for safe property references
export type ColorsType = typeof Colors;
export type ThemeMode = 'light' | 'dark';
export type ColorKey = keyof typeof Colors.light; 

// 3. System Theme Object Utility
export const theme = {
  colors: Colors,
} as const;

// 4. Default Boilerplate Layout Configurations
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

export const colors = Colors.light;

export default theme;