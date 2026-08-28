'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Theme } from '@/themes/types';
import { palettes, fonts, defaultTheme, getThemeByName } from '@/themes';

type ThemeContextType = {
  theme: Theme;
  setTheme: (name: string) => void;
  setPalette: (name: string) => void;
  setFont: (name: string) => void;
  palettes: typeof palettes;
  fonts: typeof fonts;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const STORAGE_KEY = 'portfolio-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return getThemeByName(saved);
    }
    return defaultTheme;
  });

  const setTheme = (name: string) => {
    const newTheme = getThemeByName(name);
    setThemeState(newTheme);
    localStorage.setItem(STORAGE_KEY, name);
    applyTheme(newTheme);
  };

  const setPalette = (paletteName: string) => {
    const palette = palettes.find((p) => p.name === paletteName);
    if (palette) {
      const newTheme = { ...theme, palette, name: `${palette.name}-${theme.font.name}` };
      setThemeState(newTheme);
      localStorage.setItem(STORAGE_KEY, newTheme.name);
      applyTheme(newTheme);
    }
  };

  const setFont = (fontName: string) => {
    const font = fonts.find((f) => f.name === fontName);
    if (font) {
      const newTheme = { ...theme, font, name: `${theme.palette.name}-${font.name}` };
      setThemeState(newTheme);
      localStorage.setItem(STORAGE_KEY, newTheme.name);
      applyTheme(newTheme);
    }
  };

  const applyTheme = (t: Theme) => {
    const root = document.documentElement;
    const c = t.palette.colors;

    root.style.setProperty('--background', hexToRgb(c.background));
    root.style.setProperty('--foreground', hexToRgb(c.foreground));
    root.style.setProperty('--muted', hexToRgb(c.muted));
    root.style.setProperty('--muted-foreground', hexToRgb(c.mutedForeground));
    root.style.setProperty('--card', hexToRgb(c.card));
    root.style.setProperty('--card-foreground', hexToRgb(c.cardForeground));
    root.style.setProperty('--card-border', hexToRgb(c.cardBorder));
    root.style.setProperty('--card-border-hover', hexToRgb(c.cardBorderHover));
    root.style.setProperty('--primary', hexToRgb(c.primary));
    root.style.setProperty('--primary-foreground', hexToRgb(c.primaryForeground));
    root.style.setProperty('--border', hexToRgb(c.border));
    root.style.setProperty('--accent', hexToRgb(c.accent));
    root.style.setProperty('--accent-foreground', hexToRgb(c.accentForeground));

    root.style.setProperty('--white', hexToRgb(c.white));
    root.style.setProperty('--black', hexToRgb(c.black));
    root.style.setProperty('--gray', hexToRgb(c.gray));
    root.style.setProperty('--soft-gray', hexToRgb(c['soft gray']));
    root.style.setProperty('--dark-gray', hexToRgb(c['dark gray']));
    root.style.setProperty('--cream', hexToRgb(c.cream));
    root.style.setProperty('--orange', hexToRgb(c.orange));
    root.style.setProperty('--green', hexToRgb(c.green));

    root.style.setProperty('--font-heading', t.font.heading);
    root.style.setProperty('--font-body', t.font.body);
  };

  useEffect(() => {
    applyTheme(theme);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        setPalette,
        setFont,
        palettes,
        fonts,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r} ${g} ${b}`;
}