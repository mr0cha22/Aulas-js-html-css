let valoresARetornar = [5]
let numeroGerado

function inclui ( ListaDeInteiros = [] , valorABuscar , tamanhoDaLista){

    for ( let indice = 0 ; indice < tamanhoDaLista ; indice++ ) {
        if (ListaDeInteiros[indice] == valorABuscar){
            return true
        }
    }

    return false
}

function inicio (){

    console.log('Gerar números da loteria.\n')
    let existe = false
    
    for(let indice = 0 ; indice <=4 ; indice++){
        let numero = Math.floor(Math.random() * 50) + 1;
        console.log(numero);
    }
}
inicio()