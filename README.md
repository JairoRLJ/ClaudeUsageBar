# uso-band

Mod para o Claude Code que mostra uma faixa acima da caixa de mensagem com o uso da sessão:

- **Contexto**: quanto da janela de contexto a conversa já ocupa.
- **Sessão 5h**: % usado do limite de 5 horas e o horário em que renova.
- **Semana**: % usado do limite semanal e em quanto tempo renova.
- **Cache**: QUENTE (com os minutos restantes) ou FRIO.

As cores mudam com o uso: verde abaixo de 50%, amarelo até 80%, vermelho acima.
Os limites de 5h e semana aparecem só em contas com assinatura (Pro/Max), depois da primeira resposta da sessão.

## Instalar

Num terminal com o Claude Code aberto, digite no prompt:

```
/plugin install uso-band --marketplace JairoRLJ/claude-uso-band
```

Responda `y` para adicionar o marketplace e confirme o escopo com Enter.

Ou direto do shell:

```
claude plugin install uso-band --marketplace JairoRLJ/claude-uso-band
```

No app desktop (onde `/plugin` não funciona): clique em **+** ao lado da caixa de mensagem, depois **Plugins**, **Add marketplace** com `JairoRLJ/claude-uso-band`, e então **Add plugin**.
