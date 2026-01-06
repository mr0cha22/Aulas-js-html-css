let media
let n1 , num2
let faltas

function inicio (){
    faltas =7
    n1 = 9
    n2 = 7
    console.log('Quantas faltas você teve nessa diciplina?\n' + faltas)
    if(faltas >9){
        console.log('Reprovado!')
        return
    }
    console.log('Entre com a primeira nota: ' + n1)

    console.log('Entre com a segunda nota: ' + n2)

    media = (n1 + n2) / 2
    console.log('Sua média foi: ' + media)
    if(media >=7){
        console.log('Resultado: Parabéns você foi aprovado!')
    }
    else if(media >=5 && media <7) {
        console.log('Resultado: Recuperação!')
    }
    else{
        console.log('REPROVADO.')
    }
}
inicio()