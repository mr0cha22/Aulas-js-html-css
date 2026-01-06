let soma, media
let i
let notas = []  // array vazio

function inicio() {

    soma = 0
    console.log('Digite as quatro notas do aluno para saber sua média:\n')

    // atribui as 4 notas diretamente
    notas = [4, 7, 8, 10]

    for (i = 0; i < 4; i++) {
        soma += notas[i]
    }

    media = soma / 4

    console.log("Sua média foi: " + media + '\n')
    console.log("Notas digitadas:")

    for (i = 0; i < 4; i++) {
        console.log(notas[i])
    }
}

inicio()


