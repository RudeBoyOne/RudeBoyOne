export type Palette = {
  name: string;
  label: string;
  colors: {
    white: string;
    black: string;
    gray: string;
    'soft gray': string;
    'dark gray': string;
    cream: string;
    orange: string;
    green: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    card: string;
    cardForeground: string;
    cardBorder: string;
    cardBorderHover: string;
    primary: string;
    primaryForeground: string;
    border: string;
    accent: string;
    accentForeground: string;
  };
};

export type FontScheme = {
  name: string;
  label: string;
  heading: string;
  body: string;
  import: string;
};

export type Theme = {
  name: string;
  label: string;
  palette: Palette;
  font: FontScheme;
};