let a, b, c, delta

function inicio() {
    console.log('Cálculo do Δ de uma equação do segungo grau:\n')
     a = 2
    b = 5
    c = 9
    console.log('Digite o valor de a: ' + a)
    console.log('Digite o valor de b: ' + b)
    console.log('Digite o valor de c: ' + c)
 
    console.log('Equação:' + a + 'x² + ' + b +' x +' + c +'=0')

    //calculo do delta:
    delta = b * b - 4 * a * c
    console.log('O Δ da equação é: ' + delta)
}

inicio()