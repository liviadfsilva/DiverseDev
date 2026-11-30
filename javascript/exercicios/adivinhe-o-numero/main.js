let tentativas = 0;
let repetir = true;
let numeroSecreto;

function gerarNumero() {
    return Math.floor(Math.random() * (100 + 1));
}

function jogarNovamente() {
    const continuar = prompt("Deseja continuar jogando? S/N").toUpperCase();

    if (continuar === "S") {
        tentativas = 0;
        numeroSecreto = gerarNumero();
    } else if (continuar === "N") {
        repetir = false;
    }
    else {
        console.log("Input inválido.")   
        repetir = false;      
    }
}

function jogar(){
    numeroSecreto = gerarNumero();

    while (repetir) {
        const numero = Number(prompt("Digite um número de 1 a 100: "));
        tentativas += 1;

        if (numero < 1 || numero > 100) {
            console.log("Você só pode escolher um número de 1 a 100.")        
        } else if (numero === numeroSecreto) {
            console.log(`Você acertou em ${tentativas} tentativas!`)
            jogarNovamente();
        } else if (numero < numeroSecreto) {
            console.log("O número secreto é maior.")
        } else if (numero > numeroSecreto) {
            console.log("O número secreto é menor.")
        } else {
            console.log("Input inválido.")
        }
    }
}

jogar();