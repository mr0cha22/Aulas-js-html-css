

function inicio(){
    console.log('digite uma letra' )

    const letra = 'm'

    switch (letra) {
        case 'm':
            console.log('Escolheu M')
            break;
        case 'c':
            console.log('Escolheu C')
            break;
        default:
            console.log('Escreveu outra coisa')
            break;
    }
}
inicio()