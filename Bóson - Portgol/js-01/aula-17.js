let num , pos 
let vet = [3]


function inicio(){

    //Crei um array e preencher

    for(let i = 0; i < 3; i++){
        i = 40
        console.log('Digite um valor:\n')
    }

    //Valor a pesquisar
    num = 40
    console.log('Qual valor quer pesquisar?' + ' ')
    pos = 0 

    //Pesquisa linear do array´
    
    while(pos < 2 && (vet[pos] != num)){
        pos++
    }

    if(vet[pos] == num ){
        console.log('\nNúmero encontrado no vetor!\n')
    }

    else {
        console.log('\nNúmero não foi encontrado no vetor...\n')
    }
}
inicio()