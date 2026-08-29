# Sistema de Temas (dark/light)

- **Fonte única de cores**: `src/themes/palettes/dark.ts` + `light.ts` (hex). `npm run gen:theme` (via `tsx scripts/generate-theme-css.ts`) gera `src/styles/theme.css` com `:root` (light) e `.dark` (dark), incluindo `--shadow-card-glow` por tema.
- **`index.css`**: `@theme inline` mapeia `--color-card: var(--card)`, etc. NUNCA editar `theme.css`/`:root` manualmente; NUNCA duplicar valores de cor fora das paletas.
- **Switch runtime**: `ThemeContext` (`src/contexts/ThemeContext.tsx`) aplica/remove a classe `.dark` no `<html>` e persiste em `localStorage` (`portfolio-theme`); default dark. `useTheme()` em `src/hooks/useTheme.ts`.
- **Regra semântica**: componentes consomem papéis semânticos (`bg-card`, `text-foreground`, `text-muted`) — isso faz o light mode funcionar sem reescrever componentes. Primitivas (`orange`, `green`, `white`, `black`) só em superfícies de marca/mídia.
