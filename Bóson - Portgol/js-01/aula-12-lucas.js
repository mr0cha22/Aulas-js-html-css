// Array para guardar os números sorteados
let valoresARetornar = [];
let numeroGerado;

// Função que verifica se um valor já está no array
function inclui(listaDeInteiros, valorABuscar) {
    for (let indice = 0; indice < listaDeInteiros.length; indice++) {
        if (listaDeInteiros[indice] === valorABuscar) {
            return true;
        }
    }
    return false;
}

// Função para sortear um número entre min e max
function sorteia(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Função principal
function inicio() {
    console.log("Gerar números da loteria.\n");

    for (let indice = 0; indice < 5; indice++) {
        numeroGerado = sorteia(1, 50);
        let existe = inclui(valoresARetornar, numeroGerado);

        while (existe) {
            console.log("Executou, o número duplicado é: " + numeroGerado);
            numeroGerado = sorteia(1, 50);
            existe = inclui(valoresARetornar, numeroGerado);
        }

        valoresARetornar.push(numeroGerado);
        console.log(numeroGerado);
    }
}

inicio();
