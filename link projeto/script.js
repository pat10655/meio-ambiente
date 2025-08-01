const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O aquecimento global é causado apenas pela atividade humana?",
        alternativas: [
            {
                texto: "Não, o aquecimento global é causado por uma combinação de fatores naturais e humanos, mas a atividade humana, como a queima de combustíveis fósseis e desmatamento, tem um impacto muito maior no aumento das temperaturas.",
                afirmacao: "No início ficou com medo do que essa tecnologia pode fazer. "
            },
            {
                texto: "Sim, o aquecimento global é amplamente impulsionado pela ação humana, especialmente pela emissão de gases de efeito estufa que alteram o equilíbrio do clima.",
                afirmacao: "Quis saber como usar IA no seu dia a dia."
            }
        ]
    },
    {
        enunciado: " O que é a mudança climática?",
        alternativas: [
            {
                texto: "A mudança climática refere-se a alterações de longo prazo nos padrões de temperatura e precipitação da Terra, causadas principalmente pela atividade humana e pelo aumento dos gases de efeito estufa.",
                afirmacao: "Conseguiu utilizar a IA para buscar informações úteis."
            },
            {
                texto: "A mudança climática é uma variação natural dos climas da Terra ao longo de milhares de anos, sem influência significativa da atividade humana.",

                afirmacao: "Sentiu mais facilidade em utilizar seus próprios recursos para escrever seu trabalho."
            }
        ]
    },
    {
        enunciado: "O desmatamento é sempre ruim para o meio ambiente?",
        alternativas: [
            {
                texto: "Sim, o desmatamento prejudica a biodiversidade, contribui para a emissão de CO₂ e afeta os ecossistemas que dependem das florestas para sobreviver.",
                afirmacao: "Vem impulsionando a inovação na área de IA e luta para abrir novos caminhos profissionais com IA."
            },
            {
                texto: "Não, em alguns casos, o desmatamento pode ser necessário para o desenvolvimento humano, como a expansão agrícola e a construção de infraestrutura, mas deve ser feito de forma controlada e sustentável.",
                afirmacao: "Sua preocupação com as pessoas motivou a criar um grupo de estudos entre trabalhadores para discutir meios de utilização de IA de forma ética."
            }
        ]
    },
    {
        enunciado: "A energia solar é a melhor alternativa para substituir os combustíveis fósseis?",
        alternativas: [
            {
                texto: "Sim, a produção de carne, especialmente carne bovina, contribui significativamente para a emissão de gases de efeito estufa, desmatamento e desperdício de água, além de afetar a biodiversidade..",
                afirmacao: "sim"
            },
            {
                texto: "Não, o impacto do consumo de carne é exagerado, e as práticas agrícolas modernas podem ser mais eficientes em reduzir os impactos ambientais da produção de alimentos.",
                afirmacao: "Acelerou o processo de criação de trabalhos utilizando geradores de imagem e agora consegue ensinar pessoas que sentem dificuldades em desenhar manualmente como utilizar também!"
            }
        ]
    },
    {
        enunciado: "A reciclagem é eficaz na preservação ambiental?",
        alternativas: [
            {
                texto: "Sim, a reciclagem ajuda a reduzir o desperdício de recursos naturais, diminui a poluição e reduz a quantidade de lixo enviado para aterros sanitários.",
                afirmacao: "Infelizmente passou a utilizar a IA para fazer todas suas tarefas e agora se sente dependente da IA para tudo."
            },
            {
                texto: "Não, a reciclagem não resolve o problema principal, que é a produção excessiva de resíduos. O foco deveria ser na redução e reutilização, além de políticas públicas mais eficazes.",
                afirmacao: "Percebeu que toda IA reproduz orientações baseadas na empresa que programou e muito do que o chat escrevia não refletia o que pensava e por isso sabe que os textos gerados pela IA devem servir como auxílio e não resultado final. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();