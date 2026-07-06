import type { Badge, Unit } from "@/types/content";

const REVIEW_MARKER = "<!-- REVISÃO ESPECIALISTA PENDENTE -->" as const;

export const XP_PER_LESSON = 10;

export const badges: Badge[] = [
  { id: "unit-1", title: "🎯 A casa revelada", unlock: "Concluir Unidade 1" },
  { id: "unit-2", title: "🛡️ Imune à isca", unlock: "Concluir Unidade 2" },
  { id: "unit-3", title: "🧠 Mente clara", unlock: "Concluir Unidade 3" },
  { id: "unit-4", title: "💰 Dinheiro de volta", unlock: "Concluir Unidade 4" },
  { id: "unit-5", title: "🌱 Vida nova", unlock: "Concluir Unidade 5" },
  { id: "complete", title: "🏆 Trilha completa", unlock: "Concluir tudo" }
];

export const units: Unit[] = [
  {
    id: "unit-1",
    number: 1,
    title: "A casa sempre vence",
    domain: "Como as bets funcionam",
    focus: "Por que a perda é matemática",
    objective: "Entender que a perda não é azar, é o modelo de negócio.",
    badgeId: "unit-1",
    lessons: [
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u1-l1",
        unitId: "unit-1",
        number: "1.1",
        title: "A vantagem da casa",
        objective: "Ver que o jogo é desenhado para a casa lucrar.",
        keyContent:
          "Em toda aposta, o pagamento é menor do que a chance real justificaria. Essa diferença é a margem da casa.",
        formatLabel: "Múltipla escolha",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "A vantagem da casa",
        body: [
          "Quando uma aposta parece equilibrada, ainda existe uma diferença escondida: a casa paga menos do que o risco real pediria.",
          "Essa margem não depende de sorte. Ela é o modelo de negócio. No curto prazo alguém pode ganhar, mas no conjunto a conta foi desenhada para favorecer a casa.",
          "A ideia desta lição não é aprender a calcular aposta. É enxergar por que tentar vencer esse sistema coloca você contra uma matemática que trabalha todos os dias."
        ],
        interaction: {
          type: "multiple-choice",
          prompt: "No longo prazo, quem foi desenhado para lucrar?",
          options: [
            {
              id: "house",
              label: "A casa, por causa da margem embutida.",
              correct: true,
              feedback:
                "Isso. A margem é fixa no desenho do produto, mesmo quando o resultado de um dia oscila."
            },
            {
              id: "lucky",
              label: "Quem estiver em uma fase de sorte.",
              feedback:
                "A sorte pode aparecer por pouco tempo, mas ela não muda o desenho do jogo no longo prazo."
            },
            {
              id: "study",
              label: "Quem estudar mais palpites.",
              feedback:
                "O app evita esse caminho porque ele vira estratégia de aposta. O ponto aqui é sair do jogo, não jogar melhor."
            }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u1-l2",
        unitId: "unit-1",
        number: "1.2",
        title: "Valor esperado",
        objective: "Calcular por que, em média, se perde.",
        keyContent:
          "Valor esperado = chance de ganhar x ganho menos chance de perder x perda. Nas bets ele é negativo.",
        formatLabel: "Calculadora",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "O resultado médio importa",
        body: [
          "Valor esperado é a média para onde o resultado tende quando uma ação se repete muitas vezes.",
          "Nas bets, a margem da casa empurra essa média para baixo. Apostar mais não corrige a média: só aumenta o volume exposto a ela.",
          "A calculadora usa uma margem fixa e transparente para transformar o volume semanal em perda esperada no ano."
        ],
        interaction: {
          type: "calculator",
          kind: "expected-loss",
          title: "Perda esperada no ano",
          formula: "aposta semanal x 52 x margem da casa"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u1-l3",
        unitId: "unit-1",
        number: "1.3",
        title: "O curto prazo engana",
        objective: "Entender por que ganhar no começo é armadilha.",
        keyContent:
          "No curto prazo a sorte oscila; quanto mais se joga, mais o resultado converge para a perda.",
        formatLabel: "Gráfico previsível",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Oscilar não é vencer",
        body: [
          "Um começo positivo pode parecer prova de controle. Na prática, ele é só uma oscilação de curto prazo.",
          "Quando a repetição aumenta, o efeito da margem aparece com mais clareza. Não é um sorteio ao vivo: a curva abaixo é pré-calculada para mostrar a tendência.",
          "O aprendizado aqui é simples: mais rodadas não aumentam a justiça do jogo. Elas dão mais tempo para a margem aparecer."
        ],
        interaction: {
          type: "chart",
          prompt: "Curva pré-calculada de resultado acumulado",
          points: [
            { label: "1", value: 8 },
            { label: "5", value: 2 },
            { label: "10", value: -4 },
            { label: "25", value: -12 },
            { label: "50", value: -24 },
            { label: "100", value: -42 }
          ],
          caption:
            "A linha começa oscilando e depois se aproxima da perda esperada. Não há sorteio, simulação ao vivo ou recompensa variável."
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u1-l4",
        unitId: "unit-1",
        number: "1.4",
        title: "Quanto isso te custa",
        objective: "Traduzir a margem em R$ na sua vida.",
        keyContent:
          "A margem mais seu volume vira um valor concreto por mês e por ano, comparável a metas reais.",
        formatLabel: "Reflexão",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "A matemática encontra a sua vida",
        body: [
          "Um percentual parece pequeno até virar aluguel, mercado, dívida paga ou uma viagem possível.",
          "O contador de R$ não apostados existe para fazer o movimento contrário: transformar cada dia sem aposta em algo concreto.",
          "Você não precisa se culpar pelo que passou. Precisa de números claros para decidir o próximo passo com mais liberdade."
        ],
        interaction: {
          type: "reflection",
          prompt: "Se o dinheiro que ia para aposta ficasse com você, qual destino faria sentido primeiro?",
          helper: "Pode ser quitar uma conta, montar reserva, ajudar em casa ou recuperar tranquilidade."
        }
      }
    ]
  },
  {
    id: "unit-2",
    number: 2,
    title: "Como te fisgam",
    domain: "Como as bets funcionam",
    focus: "Design persuasivo e gatilhos",
    objective: "Reconhecer que o vício é projetado, não uma falha sua.",
    badgeId: "unit-2",
    lessons: [
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u2-l1",
        unitId: "unit-2",
        number: "2.1",
        title: "O quase-ganhou",
        objective: "Reconhecer o near-miss.",
        keyContent:
          "Resultados feitos para parecer que você quase venceu ativam o cérebro quase como uma vitória.",
        formatLabel: "Identificação",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Quase não é vitória",
        body: [
          "O quase-ganhou é um resultado que parece perto da vitória, mesmo quando a perda foi completa.",
          "Essa sensação empurra a frase 'faltou pouco'. É design persuasivo: aproxima emocionalmente você da próxima aposta.",
          "Nomear o mecanismo ajuda a reduzir o poder dele. Quase ganhar ainda é perder."
        ],
        interaction: {
          type: "multiple-choice",
          prompt: "Qual exemplo mostra um near-miss?",
          options: [
            {
              id: "near",
              label: "Perdi, mas a tela destacou que faltou só um detalhe.",
              correct: true,
              feedback:
                "Isso é near-miss: a perda é embalada para parecer proximidade de vitória."
            },
            {
              id: "receipt",
              label: "Anotei quanto gastei na semana.",
              feedback:
                "Anotar gasto traz clareza. O near-miss é um desenho que transforma perda em sensação de quase vitória."
            },
            {
              id: "pause",
              label: "Fechei o app e esperei 15 minutos.",
              feedback:
                "Essa é uma resposta de proteção, não um near-miss."
            }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u2-l2",
        unitId: "unit-2",
        number: "2.2",
        title: "A recompensa imprevisível",
        objective: "Entender por que é difícil parar.",
        keyContent:
          "Recompensas em intervalos imprevisíveis criam um padrão de comportamento difícil de largar.",
        formatLabel: "Reconhecimento",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "O imprevisível prende atenção",
        body: [
          "Quando uma recompensa aparece sem padrão claro, o cérebro tende a insistir procurando a próxima.",
          "É por isso que o ZeroBet faz o oposto: XP fixo, badges previsíveis e nenhum sorteio.",
          "O que parece falta de força de vontade muitas vezes é um ambiente desenhado para manter você voltando."
        ],
        interaction: {
          type: "classification",
          prompt: "Separe o que é previsível por esforço do que é recompensa imprevisível.",
          buckets: [
            { id: "effort", label: "Previsível por esforço" },
            { id: "variable", label: "Imprevisível" }
          ],
          items: [
            { id: "xp", label: "Concluir lição e receber +10 XP", bucketId: "effort" },
            { id: "slot", label: "Continuar tentando porque uma tela promete surpresa", bucketId: "variable" },
            { id: "badge", label: "Concluir uma unidade e ganhar badge", bucketId: "effort" },
            { id: "feed", label: "Atualizar esperando algo que talvez apareça", bucketId: "variable" }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u2-l3",
        unitId: "unit-2",
        number: "2.3",
        title: "A isca do bônus",
        objective: "Enxergar a armadilha do grátis.",
        keyContent:
          "Bônus vêm com exigências que fazem a pessoa apostar muito mais do que o bônus vale.",
        formatLabel: "Decodificação",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Grátis pode sair caro",
        body: [
          "Um bônus costuma parecer dinheiro encontrado. Mas ele vem amarrado a condições que aumentam o tempo e o volume de aposta.",
          "A palavra importante é exigência: para tentar usar o bônus, a pessoa se expõe a mais perdas.",
          "Não precisamos reproduzir termos reais. Basta reconhecer o padrão: a promessa de grátis puxa você de volta ao fluxo de aposta."
        ],
        interaction: {
          type: "multiple-choice",
          prompt: "Em um bônus com exigência de apostar várias vezes antes de sacar, qual é o risco principal?",
          options: [
            {
              id: "volume",
              label: "Aumentar o volume apostado e a exposição à perda.",
              correct: true,
              feedback:
                "Certo. A isca aumenta o caminho dentro do produto, e a margem trabalha nesse caminho."
            },
            {
              id: "free",
              label: "Receber dinheiro sem custo.",
              feedback:
                "Esse é o enquadramento da propaganda. A exigência costuma transformar o bônus em mais exposição."
            },
            {
              id: "skill",
              label: "Aprender a escolher melhores apostas.",
              feedback:
                "Esse caminho não faz parte do ZeroBet. O foco é reconhecer a isca e sair dela."
            }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u2-l4",
        unitId: "unit-2",
        number: "2.4",
        title: "Seus gatilhos",
        objective: "Mapear quando e por que você aposta.",
        keyContent:
          "Notificação, tédio, emoção, álcool, amigos e jogo ao vivo podem virar gatilhos.",
        formatLabel: "Quiz pessoal",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Gatilho nomeado perde força",
        body: [
          "Gatilho não é desculpa e não é culpa. É um sinal de contexto: quando ele aparece, a vontade pode crescer.",
          "O app de aposta aprende horários e momentos. Você também pode aprender seus padrões, só que para se proteger.",
          "Marque os gatilhos que fazem sentido hoje. Isso fica salvo localmente no seu aparelho."
        ],
        interaction: {
          type: "trigger-map",
          prompt: "Quais gatilhos mais aparecem para você?",
          options: ["Tédio", "Notificações", "Jogo ao vivo", "Álcool", "Emoção forte", "Amigos"]
        }
      }
    ]
  },
  {
    id: "unit-3",
    number: 3,
    title: "Sua mente sob risco",
    domain: "Ponte cognitiva",
    focus: "Distorções que sustentam a aposta",
    objective: "Corrigir distorções cognitivas que sustentam a aposta.",
    badgeId: "unit-3",
    lessons: [
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u3-l1",
        unitId: "unit-3",
        number: "3.1",
        title: "Falácia do apostador",
        objective: "Desarmar o agora vai.",
        keyContent:
          "Eventos aleatórios não têm memória; uma sequência passada não obriga o próximo resultado.",
        formatLabel: "Exercício",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "O passado não manda no acaso",
        body: [
          "A mente procura padrões, principalmente quando existe perda ou esperança envolvida.",
          "A falácia do apostador aparece quando a pessoa acha que uma sequência passada torna o próximo resultado mais provável.",
          "Esse pensamento alimenta o 'agora vai'. A resposta protetiva é lembrar: uma aposta nova não conserta a anterior."
        ],
        interaction: {
          type: "multiple-choice",
          prompt: "Qual frase é falácia do apostador?",
          options: [
            {
              id: "fallacy",
              label: "Perdi várias vezes, então agora está mais perto de vir uma vitória.",
              correct: true,
              feedback:
                "Isso é falácia. A sequência anterior não transforma a próxima aposta em reparação."
            },
            {
              id: "pause",
              label: "Perdi e vou parar para não perseguir o prejuízo.",
              feedback:
                "Essa é uma resposta de proteção."
            },
            {
              id: "budget",
              label: "Vou olhar meu orçamento antes de decidir qualquer gasto.",
              feedback:
                "Isso é clareza financeira, não falácia."
            }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u3-l2",
        unitId: "unit-3",
        number: "3.2",
        title: "Ilusão de controle",
        objective: "Ver que ritual não muda o acaso.",
        keyContent:
          "Escolher números, sentir o momento ou ter um sistema não afeta um resultado aleatório.",
        formatLabel: "Classificação",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Sensação de controle não é controle",
        body: [
          "A ilusão de controle dá uma sensação de participação maior do que a realidade permite.",
          "Ritual, palpite e pressentimento podem até parecer pessoais, mas não mudam um mecanismo aleatório.",
          "Separar o que você controla do que não controla reduz o impulso de tentar consertar o acaso."
        ],
        interaction: {
          type: "classification",
          prompt: "Separe o que afeta sua proteção do que não afeta o resultado.",
          buckets: [
            { id: "protects", label: "Afeta minha proteção" },
            { id: "no-result", label: "Não afeta o resultado" }
          ],
          items: [
            { id: "block", label: "Silenciar notificações de aposta", bucketId: "protects" },
            { id: "feeling", label: "Sentir que hoje está diferente", bucketId: "no-result" },
            { id: "sos", label: "Usar o SOS por 15 minutos", bucketId: "protects" },
            { id: "ritual", label: "Repetir um ritual antes de apostar", bucketId: "no-result" }
          ]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u3-l3",
        unitId: "unit-3",
        number: "3.3",
        title: "Perseguir a perda",
        objective: "Reconhecer a espiral do chasing.",
        keyContent:
          "Apostar mais para recuperar o perdido é destrutivo; a perda já aconteceu e a próxima aposta segue negativa.",
        formatLabel: "Reflexão",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Recuperar no impulso aprofunda o buraco",
        body: [
          "Perseguir a perda parece uma tentativa de resolver o problema. Na prática, costuma aumentar o prejuízo e a urgência.",
          "A perda passada é custo afundado: ela dói, mas uma nova aposta não volta no tempo.",
          "Ter uma frase pronta reduz a chance de decidir no pico da emoção."
        ],
        interaction: {
          type: "reflection",
          prompt: "Complete um plano simples: se eu perder ou sentir vontade de recuperar, eu...",
          helper: "Exemplo: fecho o app, aviso alguém, abro o SOS e espero 15 minutos."
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u3-l4",
        unitId: "unit-3",
        number: "3.4",
        title: "Emoção sem aposta",
        objective: "Substituir o mecanismo de fuga.",
        keyContent:
          "A aposta pode ser fuga de emoção; respiração, adiamento e falar com alguém ajudam a atravessar a fissura.",
        formatLabel: "Prática",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "A vontade sobe, passa e desce",
        body: [
          "Fissura costuma vir em onda: cresce, fica intensa e depois perde força.",
          "A meta não é vencer a vida inteira de uma vez. É atravessar os próximos minutos sem alimentar o impulso.",
          "Pratique uma sequência curta agora. Ela também aparece no botão SOS."
        ],
        interaction: {
          type: "practice",
          prompt: "Prática de 1 minuto",
          steps: [
            "Respire devagar por quatro ciclos.",
            "Diga em voz baixa: vontade não é ordem.",
            "Adie qualquer decisão por 15 minutos.",
            "Se estiver difícil, procure alguém ou abra a tela de ajuda."
          ]
        }
      }
    ]
  },
  {
    id: "unit-4",
    number: 4,
    title: "Retomando o dinheiro",
    domain: "Letramento financeiro",
    focus: "Enxergar e organizar o dinheiro",
    objective: "Sair da névoa financeira e enxergar os números reais.",
    badgeId: "unit-4",
    lessons: [
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u4-l1",
        unitId: "unit-4",
        number: "4.1",
        title: "Para onde foi",
        objective: "Ver o gasto real.",
        keyContent:
          "Somar depósitos menos saques ao longo do tempo mostra o líquido estimado.",
        formatLabel: "Entrada guiada",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "O número tira a névoa",
        body: [
          "A memória costuma guardar vitórias marcantes e esconder perdas repetidas.",
          "Um jeito simples de ver o tamanho real é estimar depósitos e saques. Não precisa ser perfeito para ser útil.",
          "O objetivo não é se punir. É parar de andar no escuro."
        ],
        interaction: {
          type: "calculator",
          kind: "historic-loss",
          title: "Total histórico estimado",
          formula: "depósitos totais - saques totais"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u4-l2",
        unitId: "unit-4",
        number: "4.2",
        title: "Orçamento básico",
        objective: "Saber quanto entra e sai.",
        keyContent:
          "Renda menos fixas menos variáveis mostra o que sobra. O método 50/30/20 ajuda a dar forma.",
        formatLabel: "Mini-orçamento",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Dinheiro visível é dinheiro com defesa",
        body: [
          "Sem orçamento, a aposta ocupa o vácuo: aquilo que parece sobra vira combustível para impulso.",
          "A conta básica é direta. Primeiro vem renda, depois custos fixos, depois variáveis. O que sobra precisa de destino.",
          "O método 50/30/20 não é regra rígida. É um mapa simples para começar."
        ],
        interaction: {
          type: "budget",
          prompt: "Monte um mini-orçamento mensal.",
          formula: "renda - gastos fixos - gastos variáveis = sobra"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u4-l3",
        unitId: "unit-4",
        number: "4.3",
        title: "Dívida e juros",
        objective: "Entender o custo de dever.",
        keyContent:
          "Juros compostos trabalham contra você na dívida. Apostar com dinheiro emprestado é perda sobre perda.",
        formatLabel: "Calculadora",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Juros contra você",
        body: [
          "Dívida com juros altos cresce mesmo quando você está parado.",
          "Quando aposta entra junto, o risco se soma: a perda da aposta e o crescimento da dívida disputam sua tranquilidade.",
          "A calculadora mostra uma projeção determinística para um ano."
        ],
        interaction: {
          type: "calculator",
          kind: "debt-interest",
          title: "Quanto essa dívida vira em 1 ano",
          formula: "dívida x (1 + juros mensal) ^ 12"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u4-l4",
        unitId: "unit-4",
        number: "4.4",
        title: "O dinheiro tem destino",
        objective: "Dar propósito ao que sobrou.",
        keyContent:
          "Cada R$ não apostado pode virar reserva, quitação ou meta. Dinheiro sem propósito tende a voltar para a aposta.",
        formatLabel: "Definição de destino",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "O próximo real já tem lugar",
        body: [
          "O contador de R$ não apostados cresce com seus dias limpos. Ele não é prêmio externo: é dinheiro que ficou do seu lado.",
          "Sem destino, esse valor pode parecer disponível para o velho hábito. Com destino, ele vira uma escolha nova.",
          "Escolha uma função para esse dinheiro agora, mesmo que pequena."
        ],
        interaction: {
          type: "reflection",
          prompt: "Meu primeiro destino para o R$ não apostado será...",
          helper: "Reserva, quitar dívida, mercado, transporte, estudo ou algo que devolva paz."
        }
      }
    ]
  },
  {
    id: "unit-5",
    number: 5,
    title: "Construindo o novo",
    domain: "Letramento financeiro",
    focus: "Reconstruir e consolidar",
    objective: "Transformar abstinência em uma vida financeira e identidade nova.",
    badgeId: "unit-5",
    lessons: [
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u5-l1",
        unitId: "unit-5",
        number: "5.1",
        title: "Reserva de emergência",
        objective: "Criar o colchão.",
        keyContent:
          "Ter mesmo 1 mês guardado muda a relação com risco e imprevisto. Começar pequeno e automatizar.",
        formatLabel: "Meta",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Um colchão muda a conversa",
        body: [
          "Reserva de emergência reduz a sensação de que qualquer problema vira desespero.",
          "Começar pequeno conta. O primeiro objetivo pode ser uma semana de custos, depois um mês.",
          "O importante é transformar o dinheiro que antes ia para risco em proteção."
        ],
        interaction: {
          type: "calculator",
          kind: "emergency-goal",
          title: "Meta de reserva",
          formula: "gasto mensal essencial x meses de reserva"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u5-l2",
        unitId: "unit-5",
        number: "5.2",
        title: "Juros a seu favor",
        objective: "Inverter o jogo.",
        keyContent:
          "O mesmo mecanismo que afunda na dívida ajuda na poupança quando o dinheiro fica com você e ganha tempo.",
        formatLabel: "Calculadora",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Tempo do seu lado",
        body: [
          "Na dívida, juros aumentam o peso. Na reserva, juros podem aumentar sua proteção.",
          "A diferença não é mágica: é direção. O dinheiro deixa de alimentar risco e passa a trabalhar por uma meta.",
          "Esta projeção é simples e determinística. Ela não promete investimento, só mostra o efeito de guardar com constância."
        ],
        interaction: {
          type: "calculator",
          kind: "saved-money",
          title: "Se eu guardasse o que apostava",
          formula: "aporte mensal acumulado com rendimento mensal informado"
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u5-l3",
        unitId: "unit-5",
        number: "5.3",
        title: "Hábitos substitutos",
        objective: "Preencher o vácuo.",
        keyContent:
          "O vício ocupava tempo, emoção e recompensa. Substituir exige atividades que entreguem os três.",
        formatLabel: "Lista pessoal",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Tirar não basta; precisa preencher",
        body: [
          "Aposta costuma ocupar tempo, emoção e sensação de recompensa. Quando ela sai, fica um espaço real.",
          "Um hábito substituto funciona melhor quando é fácil de começar e entrega alguma sensação concreta: corpo, vínculo, foco ou descanso.",
          "Monte uma lista curta para os momentos em que a vontade aparecer."
        ],
        interaction: {
          type: "list",
          prompt: "Escolha ou escreva substitutos para testar nesta semana.",
          suggestions: ["Caminhada curta", "Banho e água", "Ligar para alguém", "Arrumar um canto da casa", "Aula ou vídeo curto", "Respiração no SOS"]
        }
      },
      // <!-- REVISÃO ESPECIALISTA PENDENTE -->
      {
        id: "u5-l4",
        unitId: "unit-5",
        number: "5.4",
        title: "Sua nova identidade",
        objective: "Consolidar o eu que não aposta.",
        keyContent:
          "Recuperação sustentável vira identidade, não força de vontade diária. Revisar dias, R$ e aprendizado.",
        formatLabel: "Reflexão-marco",
        reviewMarker: REVIEW_MARKER,
        screenTitle: "Você está construindo outro padrão",
        body: [
          "Força de vontade ajuda em alguns minutos. Identidade ajuda a organizar a vida inteira.",
          "A frase não precisa ser grandiosa. Pode ser simples: eu sou uma pessoa que protege meu dinheiro e pede ajuda quando precisa.",
          "Revise o que você acumulou: dias, R$ não apostados, lições concluídas e escolhas feitas."
        ],
        interaction: {
          type: "reflection",
          prompt: "Escreva uma frase sobre a pessoa que você está praticando ser.",
          helper: "Use palavras suas. Essa frase pode virar lembrete no SOS."
        }
      }
    ]
  }
];

export const allLessons = units.flatMap((unit) => unit.lessons);
