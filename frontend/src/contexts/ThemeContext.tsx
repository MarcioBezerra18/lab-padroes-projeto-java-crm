import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Theme } from '@fluentui/react-components';
import { appThemes } from '../theme';

type ThemeMode = 'light' | 'dark' | 'system';
interface ThemeContextValue {
  mode: 'light' | 'dark';
  theme: Theme;
  toggleMode(): void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = 'app-theme';

function readMode(): ThemeMode {
  const storedMode = window.localStorage.getItem(STORAGE_KEY);
  if (storedMode === 'light' || storedMode === 'dark' || storedMode === 'system') return storedMode;
  return 'system';
}

function resolveMode(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemeMode>(readMode);
  const [mode, setMode] = useState<'light' | 'dark'>(() => resolveMode(readMode()));

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (): void => {
      if (preference === 'system') setMode(resolveMode('system'));
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [preference]);

  function toggleMode(): void {
    const nextMode = mode === 'dark' ? 'light' : 'dark';
    setPreference(nextMode);
    setMode(nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  }

  return (
    <ThemeContext.Provider value={{ mode, theme: appThemes[mode], toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useThemeMode must be used within ThemeProvider.');
  return value;
}
