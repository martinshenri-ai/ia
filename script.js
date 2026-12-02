const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado: "Quando escolhe um novo jogo para jogar, você busca principalmente:",
    alternativas: [
      {
        texto: "A) Uma história envolvente com personagens marcantes e boa narrativa.",
        afirmacoes: "Como jogador, você é movido por histórias profundas e universos marcantes."
      },
      {
        texto: "B) Mecânicas desafiadoras, competição e evolução de habilidades.",
        afirmacoes: "Como jogador, seu foco principal está na superação técnica e na busca pelo alto desempenho."
      }
    ],
  },
  {
    enunciado: "Como costuma ser a sua rotina de jogos?",
    alternativas: [
      {
        texto: "A) Jogo para relaxar e descontrair após um dia cansativo.",
        afirmacoes: "Você utiliza os games principalmente como um refúgio para relaxar e descontrair da rotina."
      },
      {
        texto: "B) Reservo um tempo focado para cumprir metas, subir de nível ou completar conquistas.",
        afirmacoes: "Você aborda cada sessão com dedicação, buscando sempre alcançar novos objetivos e evoluir."
      }
    ],
  },
  {
    enunciado: "Em relação à companhia para jogar, você prefere:",
    alternativas: [
      {
        texto: "A) Jogar sozinho no meu próprio ritmo, sem interferências externas.",
        afirmacoes: "Você aprecia campanhas solo para explorar cada canto sem pressa."
      },
      {
        texto: "B) Jogar multiplayer com amigos ou competir contra outros jogadores online.",
        afirmacoes: "Você encontra a verdadeira diversão no trabalho em equipe ou na adrenalina do modo competitivo."
      }
    ],
  },
  {
    enunciado: "Quando encontra um desafio muito difícil ou um chefe apelativo em um jogo:",
    alternativas: [
      {
        texto: "A) Reduzo a dificuldade ou busco um guia para continuar aproveitando a experiência sem frustração.",
        afirmacoes: "Você prefere uma experiência fluida, adaptando o ritmo para evitar frustrações desnecessárias."
      },
      {
        texto: "B) Insisto dezenas de vezes até dominar o padrão e vencer por mérito próprio.",
        afirmacoes: "Você vê nas grandes dificuldades uma oportunidade para testar seus limites até alcançar a vitória."
      }
    ],
  },
  {
    enunciado: "Para você, o que define a finalização de um jogo?",
    alternativas: [
      {
        texto: "A) Chegar aos créditos finais e ver o encerramento da história principal.",
        afirmacoes: "Você considera a jornada completa assim que a história principal chega ao fim."
      },
      {
        texto: "B) Conquistar os 100%, pegar todos os troféus e explorar absolutamente tudo.",
        afirmacoes: "Você gosta de explorar 100% do conteúdo e desbloquear todas as conquistas disponíveis."
      }
    ],
  },
];

let atual = 0;
let historiaFinal = [];

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostraResultado();
    return;
  }

  const perguntaAtual = perguntas[atual];

  caixaPerguntas.textContent = perguntaAtual.enunciado;
  caixaAlternativas.innerHTML = "";
  caixaResultado.style.display = "none";
  caixaAlternativas.style.display = "flex";

  mostraAlternativas(perguntaAtual);
}

function mostraAlternativas(perguntaAtual) {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");

    botaoAlternativas.textContent = alternativa.texto;

    botaoAlternativas.addEventListener("click", () => {
      respostaSelecionada(alternativa);
    });

    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  historiaFinal.push(opcaoSelecionada.afirmacoes);
  atual++;
  mostraPergunta();
}

function mostraResultado() {
  caixaPerguntas.textContent = "Seu perfil de jogador!";
  caixaAlternativas.innerHTML = "";
  caixaAlternativas.style.display = "none";
  caixaResultado.style.display = "block";

  caixaResultado.innerHTML = "";

  textoResultado.textContent =
    historiaFinal.join(" ");

  const botaoReiniciar = document.createElement("button");
  botaoReiniciar.textContent = "Jogar novamente";

  botaoReiniciar.addEventListener("click", () => {
    atual = 0;
    historiaFinal = [];
    mostraPergunta();
  });

  caixaResultado.appendChild(textoResultado);
  caixaResultado.appendChild(botaoReiniciar);
}

mostraPergunta();


