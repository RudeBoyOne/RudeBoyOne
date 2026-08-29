# AGENTS.md — Portfólio Lucas Ferreira

## Visão Geral

Portfólio profissional (SPA estática) para Lucas Ferreira — Software Engineer.

| Item | Valor |
|------|-------|
| **Stack** | React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + shadcn/ui + Bootstrap Icons |
| **Tema** | Dark (#151312 background) |
| **Responsivo** | Desktop (>=1024px) + Mobile (<1024px) |

## Estrutura de Tasks

As tasks estão em `tasks/TASKS.md` e seguem ordem de dependência:

```
TASK-0 (Foundation) → TASK-1 (Icon) → TASK-2 a TASK-9 (Componentes) → TASK-10 (App Assembly)
```

## ⚠️ Regras por assunto — CARREGAR SOB DEMANDA

CRITICAL: Ao enfrentar as referências `@rules/*.md` abaixo, use a ferramenta **Read** para carregá-las sob demanda (need-to-know basis), relevantes à tarefa específica em mãos.

Instruções:
- **NÃO pré-carregar** todas as referências — usar lazy loading conforme a necessidade real.
- Uma vez carregadas, tratá-las como **instruções mandatórias** (sobrescrevem defaults).
- Seguir referências recursivamente quando necessário.

| Quando | Carregar |
|--------|----------|
| Implementar um componente a partir de um design do Penpot | `@rules/penpot-extracao.md` |
| Validar visualmente um componente renderizado | `@rules/penpot-validacao.md` |
| Criar/nomear qualquer cor | `@rules/penpot-cores.md` |
| Estilizar componentes / usar tokens / criar tokens canônicos | `@rules/design-system.md` |
| Organizar código (components/hooks/temas/ícones/utils) | `@rules/convencoes.md` |
| Trabalhar com tema dark/light | `@rules/sistema-temas.md` |

Resumo das 3 regras invioláveis do Penpot (detalhe nos respectivos `@rules`):
1. Extrair TODOS os valores do design no Penpot **ANTES** de codar → `@rules/penpot-extracao.md`
2. Validar visualmente via `chrome-devtools` contra o Penpot **DEPOIS** de cada componente, e **NUNCA** marcar task concluída sem validar → `@rules/penpot-validacao.md`
3. Cor = mesmo nome da cor no Penpot (`penpot.library.local.colors`); nunca inventar nomes nem usar hex solto → `@rules/penpot-cores.md`

## Comandos
```bash
npm run gen:theme  # Regenera src/styles/theme.css a partir das paletas (roda em predev/prebuild)
npm run build      # Build de produção
npm run dev # este comando não deve ser executado o usuário irá rodar a aplicação só se preocupe em acessa-la via mcp chrome-devtools
```

## ⚠️ REGRA INVIOLÁVEL: Nunca Rodar a Aplicação Sozinho

- **NUNCA iniciar o servidor de desenvolvimento (`npm run dev`) por conta própria.** A aplicação já está rodando e deve ser acessada **exclusivamente** via `chrome-devtools` (MCP). O usuário é o responsável por manter a aplicação no ar.
- **NUNCA subir servidores de preview/serviços em background** (`vite preview`, `python -m http.server`, etc.) para validar componentes. Para validar visualmente, usar a aplicação já em execução via `chrome-devtools`.
- **NUNCA executar comandos perigosos/destrutivos** (`pkill -f`, `kill -9`, `killall`, `pkill -9`, etc.) — eles podem derrubar processos do usuário ou da própria aplicação que está rodando. Se for absolutamente necessário encerrar um processo criado por você, use o PID específico (e nunca com `-9`), mas prefira não subir processos em background.
