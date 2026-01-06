let j1, j2, j3
let estado

function inicio() {
    j1 = 'f'
    j2 = 'a'
    j3 = 'a'

    console.log('Janela 1 aberta?' , j1 == 'a')
    estado = j1 == 'a' || j2 == 'a' || j3 =='a'
    console.log('Alguma janela aberta?' + estado )
    estado = j1 == 'a' && j2 == 'a' && j3 == 'a'
    console.log ('Todas as janelas estão abertas?' + estado)
}

inicio()