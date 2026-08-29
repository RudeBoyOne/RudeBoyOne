# Convenções

- **Componentes**: `src/components/`
  - **Agrupamento obrigatório**: Componentes com relação de dependência/proximidade forte devem ficar em `src/components/<dominio>/`. **Regra para agrupar**: o componente pai importa e renderiza o(s) filho(s) e, sem ele(s), nada é exibido (ex.: `projects/Projects` + `projects/ProjectCard`, `experience/Experience` + `experience/ExperienceCard`, `hero/Hero` + `hero/StatCard` + `hero/CertificationBadge`). Componentes genéricos/reutilizáveis (`ContentCard`, `Icon`, `Section`, `SectionHeading`) e standalone (`Navbar`, `StickyProfile`) ficam na **raiz** de `src/components/`.
  - **ContentCard obrigatório**: qualquer novo card com **≥80% de similaridade estrutural** com o padrão de `src/components/ContentCard.tsx` (shell do Card + bloco de mídia com fallback de ícone + título + descrição [+ ícone trailing + link]) DEVE reutilizar `ContentCard` passando `className`, `mediaClassName`, `titleClassName`, `descriptionClassName`, etc. — **nunca** criar um novo componente de card do zero.
  - **Section/SectionHeading obrigatórios**: toda seção usa `Section` (shell `w-full md:w-content-column flex flex-col gap-5`) e `SectionHeading` (título `text-section-title`/subtítulo `text-subsection-title`) — nunca repetir as strings de classe por seção.
- **Hooks**: `src/hooks/`
- **Temas**: `src/themes/` (palettes — fonte única; geram `src/styles/theme.css` via `npm run gen:theme`)
- **Ícones**: Bootstrap Icons via `<Icon name="..." />` — verificar existência no Bootstrap Icons
- **Utilitários**: `cn()` de `src/lib/utils.ts`
- **Path alias**: `@/*` → `./src/*`
