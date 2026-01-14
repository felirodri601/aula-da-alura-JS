let listaNumeroSoteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function ExibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function ExibirMensagemInicial() {
    ExibirTextoNaTela("h1", "Jogo do numero secreto");
    ExibirTextoNaTela(".texto__paragrafo", "Escolha um numero entre 1 e 100");
}

ExibirMensagemInicial();

function verificarChute() {
    let chute = Number(document.querySelector("input").value);

    if (chute == numeroSecreto) {
        ExibirTextoNaTela("h1", "Acertou!");

        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}!`;

        ExibirTextoNaTela("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");

    } else {
        if (chute > numeroSecreto) {
            ExibirTextoNaTela("p", "O número é menor");
        } else {
            ExibirTextoNaTela("p", "O número é maior");
        }

        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaNumeroSoteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaNumeroSoteados = [];
    }

    if (listaNumeroSoteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumeroSoteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    ExibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}

function limparCampo() {
    let chute = document.querySelector("input");
    chute.value = "";
}
