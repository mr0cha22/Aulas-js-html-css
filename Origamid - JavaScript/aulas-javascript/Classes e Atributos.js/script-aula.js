// // Adicione a classe ativo a todos os itens do menu

// const itensmenu = document.querySelector('.menu a');
// itensmenu.forEach((item) => {

//     item.classlist.add('ativo')

// });


// // Remove a classe ativo de todos os itens do menu e mantenha apenas no primeiro

// itensmenu.forEach((item) => {

//     item.classList.remove('ativo');

// });

// itensmenu[0].classList.add('ativo')


// // Verifique se as imagens possuem o atributo alt

// const imgs= document.querySelector('.menu a');


// Modifique o href do link externo no menu

// let querySelector = document.querySelector('span');


const x = function(){
    console.log("executou")
}

const a = "nome"
const b = 2
const c = true 
const d = {nome: "Lucas"}
const e = {}
// const nome = "XPTO"

// x()


window.addEventListener('keypress',(evento)=> {
    
    console.log(evento.key)
    console.log("apertou")


})




const pessoa = {
    nome: "Lucas",
    idade: 25,
    peso: 79,
    altura: 1.81,
    andar(direcao){},
    correr(direcao){},
    comer(comida){},
    deitar(){},
    dormir(){},
    falar(){},
    apresentarSe(){
        console.log(this)
        console.log(`Meu nome é: ${this.nome}`)
    },
    definirNome(nome){
        this.nome = nome
    }
}


function embrulhar(primitivo){
    if(typeof primitivo === 'string'){
        return String(primitivo)
    } else if (typeof primitivo === 'number') {
        return Number(primitivo)   
    } else if (typeof primitivo === 'boolean'){
        return Boolean(primitivo)
    }else
    {
        return primitivo 
    }
}



const k = embrulhar(b)



console.log(typeof k)



pessoa.apresentarSe()
pessoa.definirNome("Milton")
pessoa.apresentarSe()
pessoa.definirNome("Lucas")
pessoa.apresentarSe()

// console.log(typeof String(2))
// console.log(Number("23a"))
console.log(Boolean(""))

// console.log(x)

// if(querySelector){
//     querySelector.classList.add('teste')
// }


// let querySelectorAll = document.querySelectorAll('span')

// console.log({ querySelector: querySelector, querySelectorAll: querySelectorAll})
