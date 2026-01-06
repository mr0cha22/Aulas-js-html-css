const ingredientes = ['100G de fuba', '100g de milho', '100G de trigo' , '1 ovo', '1L de leite']
let bandeija = null

class Forno{

  peso = 100
  altura = 40
  largura = 60

  graus = 0
  tempo = 0
  compartimentoDoForno = null
  
  colocarBandeija(item){
    this.compartimentoDoForno = item
  }

  definirGraus(graus){
    this.graus = graus
  }

  definirTempoEmSegundos(tempo){
    this.tempo = tempo * 1000
  }

  asar(){

    const interval = setInterval(()=> {
        console.log('Assando...')
    }, 500)


    return new Promise((resolve, reject)=> {
        setTimeout(()=> {

                
                clearInterval(interval)

                if (this.compartimentoDoForno === 'INGREDIENTES_BATIDOS' && (this.graus === 0 || this.tempo < 1000)) {
                    this.compartimentoDoForno = 'INGREDIENTES_BATIDOS'
                } else if (this.compartimentoDoForno === 'INGREDIENTES_BATIDOS') {
                    this.compartimentoDoForno = 'INGREDIENTES_ASSADOS'
                }else{

                    this.compartimentoDoForno = 'BANDEIJA_VAZIA_E_QUENTE'
                }


                console.log(`${this.compartimentoDoForno} foi asado a ${this.graus} graus em ${this.tempo / 1000} segundos`)

                resolve(this.compartimentoDoForno)

            }, this.tempo)
        
    })
  }
}


class Batedeira{
  compartimentoDaBatedeira = []
  
  adicionarIngrediente(ingrediente){
    this.compartimentoDaBatedeira.push(ingrediente)
  }

  bater (){
      if(this.compartimentoDaBatedeira.length > 0) {
          return 'INGREDIENTES_BATIDOS'
      }

      return 'NADA'
    }
  
}



class RecietaDeBolo {

  bolo = null

  constructor(){}

  async preparar(tipo){

    const batedeira = new Batedeira()
    
    if(tipo === 'fuba'){
        
    batedeira.adicionarIngrediente(ingredientes[0])
    batedeira.adicionarIngrediente(ingredientes[0])
    batedeira.adicionarIngrediente(ingredientes[0])
    } else{
        
    batedeira.adicionarIngrediente(ingredientes[1])
    batedeira.adicionarIngrediente(ingredientes[1])
    batedeira.adicionarIngrediente(ingredientes[1])
    }
    
    batedeira.adicionarIngrediente(ingredientes[2])
    batedeira.adicionarIngrediente(ingredientes[2])
    batedeira.adicionarIngrediente(ingredientes[2])
    batedeira.adicionarIngrediente(ingredientes[2])
    batedeira.adicionarIngrediente(ingredientes[2])
    
    batedeira.adicionarIngrediente(ingredientes[3])
    batedeira.adicionarIngrediente(ingredientes[3])
    batedeira.adicionarIngrediente(ingredientes[3])

    batedeira.adicionarIngrediente(ingredientes[4])

    
    bandeija = batedeira.bater()

    const forno = new Forno()

    forno.colocarBandeija(bandeija)
    forno.definirGraus(180)
    forno.definirTempoEmSegundos(0.1)

    const itemQueSaiuDoForno = await forno.asar()


    if(itemQueSaiuDoForno === 'INGREDIENTES_ASSADOS' && tipo === 'fuba'){
        this.bolo = {tipo: 'fuba'}
        return this.bolo
    }else if (itemQueSaiuDoForno === 'INGREDIENTES_ASSADOS' && tipo === 'milho'){
        this.bolo = {tipo: 'milho'}
        return this.bolo
    }
    else{
        return {tipo:'gosmento'}
    }
  }
}


const receita = new RecietaDeBolo()
const bolo1 = await receita.preparar('fuba')

console.log(bolo1)
const bolo2 = await receita.preparar('milho')
console.log(bolo2)
