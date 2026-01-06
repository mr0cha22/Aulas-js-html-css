
    let matriz = Array(10).fill().map(() => Array(10).fill(0))
    let lin , col , soma = 0 

    function sortear(){

         for(let i = 1; i <=100; i++){

            let min = 5;
            let max = 15;
            return Math.floor(Math.random() * (max - min + 1)) + min;
         }

    }

    function inicio(){
        sortear()
        //Prencher a matriz com os números aleatórios

        for (lin = 0; lin < 10; lin++){
            for (col = 0; col < 10; col++){
                matriz[lin][col] = sortear();
            }
        }

        //Mostrar a matriz na tela em formato de tabular
        for( lin = 0; lin < 10; lin++){
            for(col = 0; col < 10; col++){
                if (col < 9 ){
                    console.log(matriz[lin][col] + ' ')
                }
                else {
                    console.log(matriz[lin][col] + '\n ')
                }
            }
        }


    }

    inicio()



