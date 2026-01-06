programa
{

     real notas[5]
     real minhanota
	inteiro media
	
	funcao inicio()
	{    
	     escreva("Digite suas notas para saber sua média. " + "\n")
	     
		escreva("\nNota do bimestre 1: ")
		leia(notas[0])
		escreva(notas[0])
		minhanota = notas[0]
		//escreva( "\n" + "Conteúdo da vaiável: " + minhanota)

		escreva("\nNota do bimestre 2: ")
		leia(notas[1])
		escreva(notas[1])
		minhanota = notas[1]

		escreva("\nNota do bimestre 3: ")
		leia(notas[2])
		escreva(notas[2])
		

		escreva("\nNota do bimestre 4: ")
		leia(notas[3])
		escreva(notas[3])
		minhanota = notas[3]

		
          notas[4] =  notas[0] + notas[1] + notas[2] + notas[3]
	     escreva("\n" + "\nSua media foi: " + notas[4] /4)
	     se(notas[4] >=7){
	     escreva("\nAprovado!!!")
	     }
	     senao se( notas[4] >=5){
	     	
	     	escreva("\nReprovado.")
	     }
	     
	     senao {
	     	escreva("\nRecuperaçao!")
	     }
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 804; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */