# ClaudeUsageBar

![ClaudeUsageBar](docs/faixa.png)

[English](#english) · [Português](#português)

---

## English

A Claude Code mod that shows a bar above the prompt box with your session usage:

- **Context**: how much of the context window the conversation already uses.
- **5h session**: % used of the 5-hour limit and when it resets.
- **Week**: % used of the weekly limit and how long until it resets.
- **Cache**: ⌛ with the minutes left while the prompt cache is active, or 💤 with "Reduced performance!" in orange once it expired (the next message reprocesses the whole conversation, so it is slower and uses more of your limits).

The ⊟/⊞ button on the left collapses the bar into a single line with the same colored values, and expands it again.

Colors follow usage: green below 50%, yellow up to 80%, red above.
The 5h and weekly limits show only on subscription accounts (Pro/Max), after the session's first response.

### Install

In a terminal running Claude Code, type at the prompt:

```
/plugin install claude-usage-bar --marketplace JairoRLJ/ClaudeUsageBar
```

Answer `y` to add the marketplace and confirm the scope with Enter.

Or from a shell:

```
claude plugin install claude-usage-bar --marketplace JairoRLJ/ClaudeUsageBar
```

In the desktop app (where `/plugin` does not run): click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `JairoRLJ/ClaudeUsageBar`, then **Add plugin**.

### Language

The **Idioma / Language** option picks the language: `auto` (default, follows your system language: Portuguese if it is Portuguese, English otherwise), `pt` or `en`. It is asked on install and can be changed later in `/config`.

---

## Português

Mod para o Claude Code que mostra uma faixa acima da caixa de mensagem com o uso da sessão:

- **Contexto**: quanto da janela de contexto a conversa já ocupa.
- **Sessão 5h**: % usado do limite de 5 horas e o horário em que renova.
- **Semana**: % usado do limite semanal e em quanto tempo renova.
- **Cache**: ⌛ com os minutos restantes enquanto está ativo, ou 💤 com "Desempenho reduzido!" em laranja quando expirou (a próxima mensagem reprocessa a conversa inteira, demora mais e gasta mais).

O botão ⊟/⊞ à esquerda recolhe a faixa numa linha só, com os mesmos valores coloridos, e expande de novo.

As cores mudam com o uso: verde abaixo de 50%, amarelo até 80%, vermelho acima.
Os limites de 5h e semana aparecem só em contas com assinatura (Pro/Max), depois da primeira resposta da sessão.

### Instalar

Num terminal com o Claude Code aberto, digite no prompt:

```
/plugin install claude-usage-bar --marketplace JairoRLJ/ClaudeUsageBar
```

Responda `y` para adicionar o marketplace e confirme o escopo com Enter.

Ou direto do shell:

```
claude plugin install claude-usage-bar --marketplace JairoRLJ/ClaudeUsageBar
```

No app desktop (onde `/plugin` não funciona): clique em **+** ao lado da caixa de mensagem, depois **Plugins**, **Add marketplace** com `JairoRLJ/ClaudeUsageBar`, e então **Add plugin**.

### Idioma

A opção **Idioma / Language** escolhe o idioma: `auto` (padrão, segue o idioma do sistema: português se for português, inglês nos outros casos), `pt` ou `en`. Ela aparece na instalação e pode ser trocada depois em `/config`.
