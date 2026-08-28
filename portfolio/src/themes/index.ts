import type { Theme, Palette, FontScheme } from './types';
import { darkPalette } from './palettes/dark';
import { poppinsFont } from './fonts/poppins';

export const palettes: Palette[] = [darkPalette];
export const fonts: FontScheme[] = [poppinsFont];

export const themes: Theme[] = palettes.flatMap((palette) =>
  fonts.map((font) => ({
    name: `${palette.name}-${font.name}`,
    label: `${palette.label} × ${font.label}`,
    palette,
    font,
  }))
);

export const defaultTheme = themes[0];

export function getThemeByName(name: string): Theme {
  return themes.find((t) => t.name === name) ?? defaultTheme;
}