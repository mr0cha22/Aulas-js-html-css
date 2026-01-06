let matriz = Array(10).fill().map(() => Array(10).fill(0));
let lin, col, soma = 0;

function sortear() {
    let min = 5;
    let max = 15;
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function inicio() {
    // Preencher a matriz com números aleatórios
    for (lin = 0; lin < 10; lin++) {
        for (col = 0; col < 10; col++) {
            matriz[lin][col] = sortear();
        }
    }

    // Mostrar a matriz formatada no console
    for (lin = 0; lin < 10; lin++) {
        let linha = "";
        for (col = 0; col < 10; col++) {
            linha += matriz[lin][col] + " ";
        }
        console.log(linha);
    }
}

inicio();
