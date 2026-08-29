# ⚠️ REGRA INVIOLÁVEL: Validação Visual Obrigatória

**Após concluir CADA task, SEMPRE:**

1. **Acessar a aplicação via `chrome-devtools`** para inspecionar o resultado visual
2. **Comparar com o design no Penpot** usando `penpot_execute_code` ou `penpot_export_shape`
3. **Verificar especificamente:**
   - Dimensões (width, height, padding, margin, gap)
   - Cores (background, foreground, borders)
   - Tipografia (font-size, font-weight, line-height)
   - Layout (flex, grid, position, sticky)
   - Hover states
   - Responsividade (desktop e mobile)
4. **Corrigir imediatamente** qualquer divergência encontrada
5. **Documentar no arquivo da task** as validações realizadas

**NUNCA marcar uma task como concluída sem ter validado visualmente contra o Penpot.**

Referência: Ver `tasks/TASKS.md` seção "Regras de Validação".

---

# Fluxo de Implementação (por task)

1. **Ler especificação** — `tasks/TASK-X-NOME.md` descreve objetivo, arquivos, layout, comportamento
2. **Extrair TODOS os valores do design no Penpot** — `penpot_execute_code` para extrair dimensões, cores, posições, paddings, alinhamentos exatos (ver `penpot-extracao.md`)
3. **Implementar** — ÚNICA fonte de verdade: valores extraídos do Penpot (NÃO do spec markdown, que pode divergir)
4. **Validar via DevTools** — `chrome-devtools` para confrontar o renderizado com os valores exatos do Penpot
5. **Build** — `npm run build` deve passar sem erros
6. **Marcar concluída** — Atualizar status no arquivo da task e em `TASKS.md`
