# ZeroBet MVP

App brasileiro de autoajuda para pessoas que apostam demais em bets e querem reduzir ou parar. O MVP é local-first, sem backend, sem autenticação e sem analytics de terceiros.

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Outros comandos úteis:

```bash
npm run typecheck
npm run build
npm audit
```

## Decisões tomadas

- Stack: Next.js 16, App Router, TypeScript e Tailwind CSS. O requisito era Next 14+, e a versão 16 foi usada para evitar advisories atuais do `npm audit`.
- Estado do usuário: salvo em `localStorage` pela chave `zerobet-state-v1`.
- Privacidade: sem login, sem servidor e sem verificação externa de abstinência.
- PWA: `manifest.json`, ícone e service worker simples para cache do app shell e conteúdo já carregado.
- Trilha: 5 unidades e 20 micro-lições em `content/units.ts`, com conteúdo fora dos componentes.
- Recompensa: +10 XP fixos por lição concluída; badges previsíveis por unidade e trilha completa.
- Check-in: uma resposta por dia, pelo fuso do dispositivo. "Não apostei" soma streak, total limpo e R$ não apostados. "Apostei" zera apenas a streak atual. Total limpo e R$ não apostados nunca diminuem.
- Congelamento: cada unidade concluída concede 1 congelamento de streak. Usar congelamento preserva a streak do dia sem somar dia limpo nem R$.
- Pós-trilha mínimo: ao concluir as 20 lições, a tela de progresso vira uma revisão simples para revisitar lições, motivo pessoal, contadores e SOS.
- Guardrails: registrados em `GUARDRAILS.md`. Não há `Math.random()` no código.

## Revisão especialista pendente

Todo conteúdo educacional precisa de validação clínica/financeira antes de publicação. As lições estão marcadas em `content/units.ts` com `<!-- REVISÃO ESPECIALISTA PENDENTE -->`.

- 1.1 A vantagem da casa
- 1.2 Valor esperado
- 1.3 O curto prazo engana
- 1.4 Quanto isso te custa
- 2.1 O "quase-ganhou"
- 2.2 A recompensa imprevisível
- 2.3 A isca do bônus
- 2.4 Seus gatilhos
- 3.1 Falácia do apostador
- 3.2 Ilusão de controle
- 3.3 Perseguir a perda
- 3.4 Emoção sem aposta
- 4.1 Para onde foi
- 4.2 Orçamento básico
- 4.3 Dívida e juros
- 4.4 O dinheiro tem destino
- 5.1 Reserva de emergência
- 5.2 Juros a seu favor
- 5.3 Hábitos substitutos
- 5.4 Sua nova identidade

## Caminhos de ajuda

- CVV: `188` e `https://cvv.org.br/`
- Jogadores Anônimos Brasil: `https://jogadoresanonimos.com.br/`
- Saúde mental no SUS: `https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental`

O ZeroBet não substitui acompanhamento profissional.
