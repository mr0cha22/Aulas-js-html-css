let notas = [5]
let minhaNota
let media

function inicio(){

    console.log('Digite suas notas para saber sua média: ' + '\n')
    notas [0] = 7
    console.log('\nNota do bimestre 1: ')
    console.log(notas[0])
    minhaNota = notas[0]

    notas [1] = 8
    console.log('\nNota do bimestre 2: ')
    console.log(notas[1])
    minhaNota = notas[1]

    notas [2] = 6.5
    console.log('\nNota do bimestre 3: ')
    console.log(notas[2])
    minhaNota = notas[2]


    notas [3] = 9
    console.log('\nNota do bimestre 4: ')
    console.log(notas[3])
    minhaNota = notas[3]


    notas [4] = notas [0] + notas [1] + notas [2] + notas [3]
    console.log('\nSua média foi: ' + notas[4] / 4)


    if (notas[4] >=7) {
        console.log('Parbéns voçê foi aprovado!')
    }
    else if (notas[4] <=5 && notas[4] <7){
        console.log('\nVocê está recupração')
    }
    else {
        console.log('Reprovado.')
    }

}

inicio()