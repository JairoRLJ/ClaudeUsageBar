# uso-band

![Faixa de uso do Claude Code](docs/faixa.png)

Mod para o Claude Code que mostra uma faixa acima da caixa de mensagem com o uso da sessão:

- **Contexto**: quanto da janela de contexto a conversa já ocupa.
- **Sessão 5h**: % usado do limite de 5 horas e o horário em que renova.
- **Semana**: % usado do limite semanal e em quanto tempo renova.
- **Cache**: ⌛ com os minutos restantes enquanto está ativo, ou 💤 com "Desempenho reduzido!" em laranja quando expirou (a próxima mensagem reprocessa a conversa inteira, demora mais e gasta mais).

O botão ⊟/⊞ à esquerda recolhe a faixa numa linha só, com os mesmos valores coloridos, e expande de novo.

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
