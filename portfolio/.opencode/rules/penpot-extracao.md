# ⚠️ REGRA INVIOLÁVEL: Extração Fiel do Design (Antes de Implementar)

**Antes de escrever QUALQUER código de um componente, extrair TODOS os valores exatos do Penpot via `penpot_execute_code`.**

A validação visual pós-implementação NÃO É SUFICIENTE. A causa raiz de entregáveis incorretos é implementar com valores "aproximados" ou do spec textual, em vez dos valores exatos do design.

**Extrair SEMPRE, do próprio design (não do spec/markdown):**
1. **Estrutura hierárquica** — percorrer `Desktop → Wrapper → Container → componente → subelementos` para entender o posicionamento e a relação entre os elementos (qual elemento reserva área, qual fica sticky, onde começa cada um)
2. **Flex layout** do container — `dir`, `rowGap`/`columnGap`, `justifyContent`, `alignItems`, `paddingTop/Right/Bottom/Left`, `verticalSizing`/`horizontalSizing`
3. **Dimensões exatas** de cada shape — width, height, borderRadius
4. **Tipografia exata** — para cada Text: fontSize, fontWeight, fontFamily, lineHeight, letterSpacing, textAlign, cor
5. **Ícones/ícones sociais** — tamanho em px de cada ícone (ex.: 24x24px) → mapear para a classe CSS correta
6. **Strokes/shadows** — strokeWidth, strokeColor, shadows
7. **Posições relativas** — `parentX`/`parentY` e `x`/`y` para entender o espaçamento real entre elementos
8. **texto literal** — o `characters` real de cada Text (ex.: nome completo, pontuação exata)

**Depois de extrair, usar esses valores LITERALMENTE no código** — nunca substituir por valores aproximados ("rounding", chutes, ou valores da spec markdown que divergirem do design).

> **Lição aprendida (TASK-3 StickyProfile):** A 1ª implementação usou `p-6` (24px), `items-start`, `size="lg"` (18px) e sem área reservada para a navbar — tudo valor "aproximado". A 2ª implementação extraiu os valores exatos do Penpot (padding 36/30px, items-center + space-between, ícones 24px, wrapper y=204px) e o resultado ficou fiel ao design. **O erro foi implementar a partir do spec markdown sem consultar os valores exatos no Penpot.**

Referência: Ver `tasks/TASKS.md` seção "Regras de Validação".
