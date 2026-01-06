let  y , x , aux

function inicio() {
    
    y = 20
    x = 15

    console.log('Determine um valor para x: ') 

    console.log('Determine um valor para y: ')
    
    //Rotina para troca de valores de variaveis

    aux = y
    y =  x
    x = aux

    console.log('x agora vale: ' + x + '\n')
    console.log('y agora vale: ' + y + '\n')
}
inicio()