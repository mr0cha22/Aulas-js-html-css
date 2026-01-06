let val1, val2

function somar(num1 , num2) {
    let resultado
    //Realizar a soma dos dos dois números
    resultado = num1 + num2
    console.log('A soma dos números é: ' + resultado + "\n")
}

function subtracao(num1 , num2) {
    let resultado
    //Realizar a subtração dos dos dois números
    resultado = num1 - num2
    console.log('A subtração dos números é: ' + resultado + "\n")
}

function mutiplicacao(num1 , num2) {
    let resultado
    //Realizar a mutiplicação dos dos dois números
    resultado = num1 * num2
    console.log('A mutiplicação dos números é: ' + resultado + "\n")
}

function divisao(num1 , num2) {
    let resultado
    //Realizar a divisão dos dos dois números
    resultado = num1 / num2
    console.log('A divisão dos números é: ' + resultado + "\n")
}

function inicio () {
    val1 = 55
    val2 = 22
    console.log('Entre com o número: ' + val1)
    console.log('Digite outro número: ' + val2)
   
   
    somar(val1, val2)
    subtracao(val1, val2)
    mutiplicacao(val1, val2)
    divisao(val1, val2)




}


inicio()