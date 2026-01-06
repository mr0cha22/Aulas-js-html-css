let num

function inicio(){
    console.log('Gerar número aleatório\n')
    for(let i = 1; i <=100; i++){

    let min = 5;
    let max = 15;
    let numero = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(numero);

    }
}

inicio()