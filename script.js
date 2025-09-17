
// window.addEventListener("DOMContentLoaded", () => {
//     numeroDeTentativasEDesign();
// })


// function numeroDeTentativasEDesign() {

//     const niveis = [
//     ["facil", 10],
//     ["medio", 7],
//     ["dificil", 5],
//     ["insano", 2],
// ]

//     const botaoClicado = document.querySelectorAll(".dificuldade");

//     botaoClicado.forEach((botao,indice) => {

//         botao.addEventListener("click", () =>{
//             const nivelSelecionado = niveis[indice][0]; //dificuldade
//             const tentativas = niveis[indice][1]; //tentativas

//             tentativasRestantes = tentativas;


//             document.body.classList.remove("facil","medio","dificil","insano");
//             document.body.classList.add(nivelSelecionado);
//         })

//     });

// }

// Função anônima que gera um numero 
// aleatório de 1 até 100 quando a página carrega
let numeroSecreto = 0;

while (numeroSecreto < 1 || numeroSecreto > 100 || isNaN(numeroSecreto)) {
    const gerarNumeroAleatorio = () => parseInt(Math.random() * 101);
    numeroSecreto = gerarNumeroAleatorio();
}
    console.log(numeroSecreto);

let tentativasRestantes = 10;

const obterElemento = (id) => document.getElementById(id);

function validarChute() {

    let pegaChute = document.getElementById("inputChute").value;

    const botao = obterElemento("botaoChutar");

    if (pegaChute < 1 || pegaChute > 100 || isNaN(pegaChute)) {
        alert("Informe um valor válido!");
    } else {
        if (pegaChute == numeroSecreto) {
        botao.disabled = true;
        return obterElemento("resultado").innerText = `Você ganhou! O número secreto era ${numeroSecreto}`;
    }

    if(pegaChute != numeroSecreto && tentativasRestantes > 0) {

        tentativasRestantes--

        obterElemento("tentativasRestantes").innerText = `Tentativas: ${tentativasRestantes}`;

        if (tentativasRestantes == 0) {
            botao.disabled = true;
            return obterElemento("resultado").innerText = `Você perdeu! O número secreto era ${numeroSecreto}`
        } else {
            if (pegaChute < numeroSecreto) {
                return obterElemento("resultado").innerText = "O número secreto é maior";
            } else {
                return obterElemento("resultado").innerText = "O número secreto é menor";
            }
        }
    }
    }

}