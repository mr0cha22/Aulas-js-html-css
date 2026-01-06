let cont , contA, contB, aux
let vet = [3]

function inicio() {

      //Preencher o Array

      for(cont = 0; cont <= 2; cont++){
        console.log('Digite um número: ')
        vet[cont]
      }

      for(contA = 0; contA <= 2; contA++) {
        for(cont = contA + 1 ; contB <=2; contB++) {
            if(vet[contA] > vet[contB]){
                aux = vet[contB]
                vet[contB] = vet[contA]
                vet[contA] = aux
            }
        }
      }
      for(cont = 0; cont <= 2 ; cont++) {
        console.log(vet[cont] + ' ')
      }
}
inicio()