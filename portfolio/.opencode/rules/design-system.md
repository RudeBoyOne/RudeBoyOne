# ✏️ Padrões de Estilização (Regras Canônicas do Design System)

**Sistema flexível e evolutivo.** Estas regras aplicam-se a TODOS os componentes existentes e FUTUROS. A ideia central: **todo padrão que se repete muitas vezes vira um token nomeado** — por nome é mais fácil lembrar, estilizar e manter consistência. Nada de valores arbitrários soltos no código.

### A. Como identificar um padrão canônico (processo)

Toda vez que notar **o mesmo valor de estilo repetido em 2+ locais** (raio, cor, espaçamento, transição, hover, etc.):

1. **Pergunte**: esse valor representa um **conceito** (ex.: "card", "media") ou apenas um número solto?
2. Se for um **conceito**, promova a token nomeado e passe a usá-lo por nome.
3. **1 única ocorrência** → pode manter inline; **2+ ocorrências** → crie o token (mesmo que ainda não previsto abaixo).
4. Registre o novo token no catálogo por categoria (abaixo) e no `@theme`/paleta conforme o tipo.

> **Fonte da verdade sempre o design no Penpot** (`penpot.library`/shapes). Não adivinhar valores nem inventar nomes conflitantes.

### B. Convenção de nomenclatura

- **Nome do token = o conceito, não o número** (ex.: `card`, `media`, `muted`, `primary`) → gera a utility nomeada (`rounded-default`, `border-card`, `text-muted`).
- **Dimensões/forma** → prefixar pela categoria do namespace Tailwind: `--radius-*`, `--color-*`, `--spacing-*`, `--shadow-*`, `--font-*`, `--ease-*`, `--duration-*`, `--text-*` (tamanhos de tipografia), `--width-*` (larguras).
- **Estados** → sufixo `-hover`/`-active`/`-focus` (ex.: `card-border-hover`).
- **Cores = mesmo nome da cor no Penpot** (`white`, `black`, `gray`, `soft gray`, `orange`, `green`…) — ver `penpot-cores.md`.
- **NUNCA** usar literal arbitrário (ex.: `rounded-[16px]`, `hover:border-[#3a3a3a]`) se existir token com o mesmo conceito.

### C. Catálogo de tokens canônicos (por categoria)

#### C1. Border Radius
| Token | Utility | Valor | Uso |
|-------|---------|-------|-----|
| `--radius-default` | `rounded-default` | `16px` | Raio canônico principal: todos os cards (Project, Experience, Academic, Article), `StickyProfile`, `Navbar` (container e itens), imagem de perfil |
| `--radius-medium` | `rounded-medium` | `10px` | Mídia dos cards (overview de projeto), badges AWS/Linux |
| — | `rounded-none` | `0` | StatCards (superfícies sem borda) |

Regras: todo card novo usa `rounded-default`; os tokens subtendem os cantos (`rounded-t-default`, `rounded-b-medium`…); integrados ao `tailwind-merge` em `src/lib/utils.ts` (não remover — sobrescrevem o `rounded-xl` do shadcn `Card`).

#### C2. Border
| Propriedade | Valor |
|---|---|
| Largura | `1px` (`border`) |
| Cor base | `card-border` = `#2a2a2a` (suavização do `#000000` do design sobre fundo escuro) |
| Cor hover | `card-border-hover` = `#3a3a3a` → `hover:border-card-border-hover` |
| Cards claros | `border-black` (ex.: StickyProfile sobre `bg-white`) |

#### C3. Shadow
O design não usa `box-shadow`; cards se distinguem pela borda sutil + `bg-black`. **Exceção canônica:** hover de cards `Academic`/`Experience` usa `--shadow-card-glow` (glow neutro sutil atrás do card). *Se um novo shadow se repetir 2+ vezes*, criar `--shadow-*` no lugar de espalhar literais.
| Token | Utility | Valor | Uso |
|-------|---------|-------|-----|
| `--shadow-card-glow` | `shadow-card-glow` | `0 0 10px 0 rgb(var(--white)/0.05), 0 0 28px 0 rgb(var(--white)/0.10)` | Glow no hover de Academic/Experience (via `card-no-link-hover`) |

#### C4. Hover & Transições
| Padrão | Hover | Transição |
|--------|-------|-----------|
| Card link (Projetos/Artigos) | `card-link-hover` = `border-color → card-border-hover` + `scale(1.02)` | `transition-all duration-200 ease-in-out` |
| Card no-link (Academic/Experience) | `card-no-link-hover` = `border-color → card-border-hover` + `box-shadow: var(--shadow-card-glow)` | `transition-all duration-200 ease-in-out` |
| Ícone trailing (seta) | `group-hover:text-orange` | `transition-colors` (200ms) |
| Itens Navbar | `hover:text-foreground` + `hover:bg-foreground/10` | `transition-colors duration-200` |
| Navbar container | — | `transition-all duration-300` |
| Ícones sociais | `hover:scale-110` | `transition-transform duration-200` |

Regras: os efeitos de hover de cards são utilities nomeadas (`card-link-hover`/`card-no-link-hover`) definidas via `@utility` em `src/index.css`; a transição permanece no componente — o token cobre só o efeito visual. `ContentCard` expõe `hoverClassName` (default `card-link-hover`).

#### C5. Tipografia (tamanhos canônicos — fonte da verdade: `Ativos → Tipografias` no Penpot)
Os nomes seguem as tipografias do design. Cada token agrupa `font-size` + `font-weight` + `line-height` consistentes; a família fica por `font-heading`/`font-body`.
| Token | Utility | Valor | Uso |
|-------|---------|-------|-----|
| `--text-section-title` (+ `-lg`) | `text-section-title` / `md:text-section-title-lg` | 59px → 130px | Título de seção (Projetos, Experiência, Formação, Hero) |
| `--text-subsection-title` (+ `-lg`) | `text-subsection-title` / `md:text-subsection-title-lg` | 57px → 120px | Subtítulo de seção (Ex.: "experiência") |
| `--text-card-title` | `text-card-title` | 36px @700 | Título de card (`ContentCard` h3) |
| `--text-card-subtitle` | `text-card-subtitle` | 20px @600 | Subtítulo de card (Ex.: cargo/periodo Experience) |
| `--text-paragraph-1` | `text-paragraph-1` | 24px | Parágrafo/descrição (Academic desc, Hero intro) |
| `--text-paragraph-2` | `text-paragraph-2` | 18px | Texto secundário |
| `--text-stat-number` (+ `-lg`) | `text-stat-number` / `md:text-stat-number-lg` | 67px → 110px @700 | Número do StatCard (Hero) |
| `--text-stat-label` (+ `-lg`) | `text-stat-label` / `md:text-stat-label-lg` | 14px → 24px @400 | Rótulo do StatCard (Hero) |

Regras: títulos responsivos usam o par base + `md:text-*-lg` (NÃO `@media` no token — o sufixo `--@md` não é suportado para `text-*`); TODAS essas classes devem estar no `extendTailwindMerge` (grupo `font-size`) em `src/lib/utils.ts`, senão o `cn()` as descarta na presença de `text-white`/`text-gray`.

#### C5b. Ícones (tamanhos canônicos)

Centralizados no `Icon` (`src/components/Icon.tsx`) via `size`: `sm`(14) < `md`(16) < `lg`(18) < `xl`(20) < **`icon`(24px = `text-2xl`)** < **`logo`(49px)**. Usar por nome (`<Icon size="icon">`) em vez de `text-2xl`/`text-[49px]` soltos.

#### C6. Larguras/Larguras estruturais
| Token | Utility | Valor | Uso |
|-------|---------|-------|-----|
| `--width-content-column` | `w-content-column` | 788px | Coluna de conteúdo (Hero, Projects, Experience, Academic, App) |
| `--width-card-media` | `w-card-media` | 196px | Largura da mídia/logo dos cards (Academic/Experience) |
| `--max-w-page-frame` | `max-w-page-frame` | 1232px | Container da página inteira (App) |
| `--spacing-section-gap` + `-mobile` | `gap-section-gap` / `max-md:gap-section-gap-mobile` | 100px / 70px | Espaço entre colunas/seções (App) |

Regras: integrados ao `extendTailwindMerge` (grupos `w`/`max-w`/`gap`); usados com prefixo responsivo (`md:w-content-column`).

#### C6b. Composições canônicas (via `@utility`)

Padrões de UI repetidos que combinam várias propriedades:
| Utility | Intervalo | Uso |
|---------|-----------|-----|
| `card-shell` | superfície do card (bg `--card`, border 1px `--card-border`, `--radius-default`, overflow hidden) | Todos os cards via shell (`ContentCard`, `ArticleCard`) — substitui `bg-card border border-card-border rounded-default overflow-hidden` |
| `trailing-icon` | seta de card: hidden no mobile, `24px`, `--card-foreground`, `group-hover` → orange | Ícone trailing de `ContentCard`/`ArticleCard` |

#### C7. Footprint máximo de mídia/logo
| Token | Utility | Valor | Uso |
|-------|---------|-------|-----|
| `--max-w-logo` | `max-w-logo` | 120px | Largura máxima do `<img>` de logo nos cards (Academic/Experience) |
| `--max-h-logo` | `max-h-logo` | 120px | Altura máxima do `<img>` de logo |

Regras: normalizam o footprint visual dos logos de proporções distintas (itau 1:1, brickup 2.27:1, fatec 1.58:1, univesp ~1.7:1) — todos ficam centralizados dentro de um limite uniforme sobre o fundo preto da mídia (`object-contain` + `items-center` do `ContentCard`). Como o namespace `--max-w-*`/`--max-h-*` NÃO gera utilities automaticamente no Tailwind v4, as utilities são definidas via `@utility` em `src/index.css` referenciando os tokens do `@theme`; adicionar também ao `extendTailwindMerge` (grupos `max-w`/`max-h`).

### D. Onde registrar um novo token canônico

1. **`src/index.css` → `@theme`**: namespace conforme o tipo (`--radius-*`, `--color-*`, `--text-*`, `--width-*`, `--spacing-*`, …). Gera a utility automaticamente no Tailwind v4. **Exceção:** se o namespace NÃO auto-gerar a utility (ex.: `--max-w-*`/`--max-h-*`), definir a utility via `@utility <classe> { … }` em `src/index.css` referenciando o token do `@theme`.
2. **Tailwind-merge**: adicionar ao `extendTailwindMerge` em `src/lib/utils.ts` **todo token de raio** (grupo `rounded`), **tipografia** (grupo `font-size`), **largura** (grupo `w`/`max-w`/`max-h`) e **gap** (grupo `gap`) — sem isso o `cn()` descarta/colide com utilitários do shadcn e cores (ex.: `text-card-title` + `text-white`).
3. **Cor**: registrar (apenas) na paleta `src/themes/palettes/dark.ts` ou `light.ts` e no tipo `src/themes/types.ts` (quando par claro/escuro → nas duas paletas). O `npm run gen:theme` regenera `src/styles/theme.css` (`:root`=light, `.dark`=dark); NÃO editar `theme.css` nem `:root` manualmente.
4. **Documentar**: adicionar linha no catálogo acima (AGENTS.md) e na tabela resumo de `tasks/TASKS.md`.
5. **Aplicar** por nome nos componentes (refatorar literais existentes que correspondam ao conceito).

### E. Escala de raio atual (níveis definidos)

`0 (StatCard) < 10px (medium) < 16px (default)`. Novos níveis só após 2+ repetições.
