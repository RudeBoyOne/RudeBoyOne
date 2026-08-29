# ⚠️ REGRA INVIOLÁVEL: Nomes de Cores = Nomes do Penpot

**TODA cor utilizada no projeto deve usar o MESMO NOME da cor correspondente no Penpot (`Ativos → Cores`), também conhecido como "assets → colors" na API.**

| Nome no Penpot | Valor | Padrão de uso |
|----------------|-------|---------------|
| `white` | `#ffffff` | `text-white`, `bg-white` |
| `black` | `#151312` | `bg-black`, `border-black`, `text-black` |
| `gray` | `#998f8f` | `text-gray` (texto terciário) |
| `soft gray` | `#b6b4bd` | `text-soft-gray` (texto secundário) |
| `dark gray` | `#6a6b6e` | `text-dark-gray` (segunda cor do título mobile) |
| `cream` | `#faf7f3` | `bg-cream` |
| `orange` | `#f46c38` | `bg-orange` (badge AWS) |
| `green` | `#c5ff41` | `bg-green` (badge Linux) |

**Regras:**
1. **NUNCA usar nomes inventados** (`aws-orange`, `linux-green`, etc.). O token se chama `orange`, `green`, etc.
2. **NUNCA usar hex literais** em componentes quando existir token com nome equivalente (ex.: `text-[#b6b4bd]` → `text-soft-gray`).
3. **Cores primitivas vs semânticas:** as cores do Penpot (`white`, `black`, `gray`…) são tokens **primitivos/marca** e vivem no `@theme inline`. NO componente, o consumo deve ser **semântico** (papel no UI): `card`, `foreground`, `muted`, `muted-foreground`, `accent`. Ex.: superfície de card = `bg-card` (não `bg-black`); texto sobre card = `text-card-foreground` (não `text-white`); texto secundário = `text-muted` (não `text-soft-gray`). Isso é o que permite o switch dark/light sem reescrever componentes. Exceção intencional (constante visual): superfícies de mídia/thumbnail (`bg-black`), StickyProfile invertido (`bg-white`), texto sobre badge colorido (`text-white` sobre `bg-orange`).
4. As cores estão declaradas como tokens em `src/themes/palettes/dark.ts`/`light.ts` (**única fonte**) e são geradas para `src/styles/theme.css` (`:root`=light, `.dark`=dark) pelo script `npm run gen:theme` (roda automaticamente no `predev`/`prebuild`). O `index.css` mapeia via `@theme inline` (`--color-card: var(--card)`).
5. Se a cor NÃO existir como token no Penpot, ainda assim dar nome condizente com o design e não conflitar com os nomes da biblioteca.

> **Fonte da verdade:** Consultar SEMPRE `penpot.library.local.colors` antes de nomear qualquer cor nova.

Referência: Ver `tasks/TASKS.md` seção "Regras de Validação".
