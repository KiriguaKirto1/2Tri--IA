const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você está visitando um museu de arte moderna. Ao ver uma obra abstrata que mistura formas e cores caóticas, o que pensa?",
        alternativas: [
            {
                texto: "É confuso, mas sinto que a arte deve provocar sentimentos.",
                afirmacao: "Mostra abertura para diferentes formas de expressão artística."
            },
            {
                texto: "Não entendi nada, prefiro arte mais realista.",
                afirmacao: "Valoriza representações visuais mais tradicionais e concretas."
            }
        ]
    },
    {
        enunciado: "Em uma roda de conversa, um colega cita um escritor africano contemporâneo. Como você reage?",
        alternativas: [
            {
                texto: "Fico curioso e anoto o nome para pesquisar depois.",
                afirmacao: "Demonstra interesse pela diversidade literária e cultural."
            },
            {
                texto: "Prefiro autores clássicos, como Machado de Assis ou Shakespeare.",
                afirmacao: "Valoriza a tradição literária e seus grandes nomes."
            }
        ]
    },
    {
        enunciado: "Na escola, propõem uma apresentação sobre culturas indígenas brasileiras. Você prefere:",
        alternativas: [
            {
                texto: "Pesquisar histórias, rituais e lendas para valorizar a sabedoria ancestral.",
                afirmacao: "Busca compreender e divulgar culturas originárias com respeito."
            },
            {
                texto: "Falar sobre a situação atual e os desafios enfrentados pelos povos indígenas.",
                afirmacao: "Preocupa-se com questões sociais e direitos humanos contemporâneos."
            }
        ]
    },
    {
        enunciado: "Durante um festival cultural, você pode escolher entre um documentário sobre o samba ou um curta sobre grafite urbano. Qual você assiste?",
        alternativas: [
            {
                texto: "O documentário sobre o samba! Quero entender mais sobre essa raiz musical brasileira.",
                afirmacao: "Valoriza a musicalidade popular como forma de identidade nacional."
            },
            {
                texto: "Prefiro o curta sobre o grafite. Gosto de arte nas ruas e sua ligação com a juventude.",
                afirmacao: "Acredita na arte urbana como expressão legítima e transformadora."
            }
        ]
    },
    {
        enunciado: "Você está criando uma exposição virtual para sua escola. O que decide mostrar?",
        alternativas: [
            {
                texto: "Obras de artistas de diferentes regiões e etnias.",
                afirmacao: "Defende a representatividade cultural e o diálogo entre diferentes vozes artísticas."
            },
            {
                texto: "Uma linha do tempo com as principais expressões culturais do Brasil ao longo do tempo.",
                afirmacao: "Busca apresentar uma visão histórica e educativa da cultura brasileira."
            }
        ]
    }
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

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Seu perfil cultural é...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
