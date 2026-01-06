let nome

function inicio(){
    nome = 'Milton'
    console.log('Digite seu nome, ou x para parar:')

    while(nome != 'x') {
        console.log('Bem-vindo, ' + nome)
        console.log('Digite seu nome, ou x para parar:')
    }
    console.log('Até logo!')
}

inicio()