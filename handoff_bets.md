# Handoff — Projeto "ZeroBet"

**Data da sessão:** 01/07/2026
**Objetivo deste documento:** permitir que uma futura sessão retome o projeto sem perder contexto.

---

## 1. A meta que estamos buscando

Construir um produto que ajude pessoas prejudicadas pelas apostas (bets), **sem usar dinheiro real e sem replicar a mecânica do jogo de azar**.

- **Público-núcleo (prioridade):** quem **já aposta demais e quer reduzir/parar** por conta própria — não é prevenção pura nem tratamento clínico de transtorno severo; é a faixa do meio (autoajuda / redução de dano).
- **Público-halo (efeito desejado):** público geral, para **prevenir novos viciados** — mas provavelmente via **conteúdo/marca compartilhável**, não como um segundo produto.
- **Mecânica central:** recompensar a **abstinência** ("dias sem apostar") de forma gamificada — na prática, um *contingency management* (gestão de contingências) digital.
- **Motor de engajamento:** uma **trilha educacional estilo Duolingo** (o usuário progride num domínio real, não só "bate ponto"), trançando **"como as bets funcionam" + letramento financeiro**.
- **Escopo do MVP:** **recompensas simbólicas** (progresso, status, marcos) para testar o conceito — sem prêmios de valor real por enquanto.

---

## 2. Estado atual do projeto

### ✅ Pontos fortes
- **Conceito saiu de um lugar problemático para um defensável.** A ideia original (simular cassino) foi substituída por um modelo de recuperação + prevenção.
- **A mecânica central tem base científica.** Recompensar abstinência é *contingency management*, intervenção com evidência para comportamentos aditivos.
- **Público-alvo (wedge) decidido**: "já aposto demais e quero reduzir".
- **Trilha educacional completa já desenhada**: 5 unidades, 20 micro-lições, com guardrails de design embutidos (ver `trilha-zerobet.md`).
- **Decisão de recompensa simbólica** elimina, por ora, a necessidade de verificação pesada.

### ⚠️ Impeditivos e riscos em aberto
| Risco | Situação |
|---|---|
| **Verificação de abstinência** | Não resolvido para o futuro. Autorrelato basta no v1 (prêmio simbólico), mas volta a ser problema central quando/se entrarem prêmios de valor real. |
| **Modelo de negócio (quem paga os prêmios reais)** | Indefinido. Adiado porque o v1 é simbólico. |
| **Trilha é finita (20 lições)** | Buraco de retenção: quando acaba, some o "aprender" e volta o risco de "bater ponto". Precisa de um **modo pós-trilha/manutenção**. |
| **Conteúdo precisa de validação** | A estrutura pedagógica está pronta, mas o conteúdo sobre vício (clínico) e finanças precisa de revisão por especialistas antes de publicar. |
| **Enquadramento legal** | Muito melhor sem acaso (provavelmente fora da Lei 5.768/71). Mas: evitar **alegação de saúde** ("curar vício"); posicionar como autoajuda/redução de dano; atenção a regras de programa de fidelidade. |
| **Design de recaída** | Quebrar streak pode ser gatilho. Regra definida: nunca zerar tudo; separar "streak atual" de "total de dias"; permitir "congelar". |
| **Aquisição do público de prevenção** | Estigma: pessoa saudável não baixa "app de viciado". Prevenção tende a ser camada de conteúdo/marketing, não feature. |
| **Recompensa extrínseca perde efeito** | Literatura de CM indica que o efeito diminui quando o incentivo para. Gamificação precisa migrar de "ponto" para "identidade". |

---

## 3. Arquivos

| Arquivo | Conteúdo |
|---|---|
| `trilha-zerobet.md` | Trilha educacional completa do MVP: 5 unidades, 20 micro-lições, guardrails, badges e avisos. |
| `handoff.md` | Este documento. |

*(Não há código ainda — o projeto está na fase de definição de produto.)*

---

## 4. O que tentamos e descartamos (com o porquê)

| Ideia descartada | Por que caiu |
|---|---|
| **v1: simular cassino** (crash games, roleta) com recompensas | **Ético:** replica o motor de dopamina do vício, efeito "porta de entrada", atrai justamente os jovens vulneráveis. **Legal:** cai na Lei 5.768/71 como "operação assemelhada" a sorteio; o próprio traço de "estimular o jogo de azar" é motivo de **indeferimento** (Decreto 70.951/72); prêmio não pode ser dinheiro; só PJ pode operar; taxa de 10%; a isenção de "concurso cultural" exige ausência de acaso — que era o coração do produto. |
| **Atender prevenção + recuperação ao mesmo tempo no MVP** | As duas exigem a mesma feature construída de formas opostas (tom, verificação, design de recaída, risco legal). Mantido como **visão de longo prazo**, mas **sequenciado**, não simultâneo. |
| **Verificar abstinência checando o e-mail em sites de aposta** | Mede o estado errado: detecta "tem conta" (estático), não "não apostou hoje" (dinâmico). Sem API; sites bloqueiam enumeração de e-mail (ToS/segurança); impossível cobrir todos os sites (regulados + offshore); dado sensível na LGPD. **Reaproveitado** como segmentação no onboarding, não verificação diária. |
| **Verificação via Open Finance no MVP** | Complexidade alta demais para agora. **Adiada** — só necessária quando existirem prêmios de valor real. |
| **Copiar o Duolingo literalmente** (ensinar hobby genérico: xadrez, música, idioma) | O domínio precisa ser **adjacente à recuperação**. Um hobby genérico dilui a missão e some a resposta para "por que um apostador usaria isso?". |
| **Prêmios de valor real no v1** | Criam incentivo para fraudar → exigiriam verificação cara. **Adiados** em favor de recompensas simbólicas para validar o conceito. |

---

## 5. O próximo passo que deveríamos dar

**Recomendado:** desenhar o **loop diário do app** (integrando trilha + check-in + ferramentas anti-fissura) **e** definir o **modo pós-trilha/manutenção** — porque são as lacunas *estruturais* que faltam para isso virar um produto, e não só um currículo. O modo pós-trilha ataca diretamente o maior risco em aberto (retenção após as 20 lições).

**Alternativa de menor esforço:** escrever o **texto real de tela da Unidade 1** ("A casa sempre vence") — a mais universal e compartilhável — para ver a trilha ganhando forma antes de investir na arquitetura do loop.

*Sugestão honesta:* conteúdo (Unidade 1) é gratificante, mas não fecha nenhum dos furos estruturais. Se o objetivo é validar que isto é um **produto** viável, o loop diário + modo pós-trilha rendem mais.

---

## Base das decisões (fontes)
- **Jurídico (Brasil):** Lei 5.768/1971 e Decreto 70.951/1972 — regime de distribuição gratuita de prêmios / promoções comerciais; competência atual da Secretaria de Prêmios e Apostas (MF) e CAIXA.
- **Comportamental:** literatura sobre *contingency management* para comportamentos aditivos (eficácia, limitações de verificação e de durabilidade do efeito) e sobre jogo simulado / social casino (elementos de aposta, efeito porta de entrada, atração de jovens vulneráveis).
- *Observação:* estas fontes fundamentam as decisões, mas o conteúdo final precisa de validação por especialistas antes de publicação.
