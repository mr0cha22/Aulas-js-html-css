programa
{
     inteiro val1, val2

	
	funcao somar(inteiro num1, inteiro num2) {
		inteiro resultado
		//Realizar a soma dos dois números:
		resultado = num1 + num2
		escreva("A soma dos numeros é:", resultado)
		escreva("\n")
	}

     funcao subtracao(inteiro num1, inteiro num2) {
            inteiro resultado
		 //Realizar a subtração dos dois números:
		resultado = num1 - num2
		escreva("A subtração dos números é:", resultado ,"\n")
     }

     funcao mutiplicacao(inteiro num1, inteiro num2) {
		inteiro resultado
           //Realizar a mutipicação dos dois números:
		 resultado = num1 * num2
		 escreva("A mutiplicação dos números é:",resultado  ,"\n" )
     }

     funcao divisao(inteiro num1, inteiro num2) {
		inteiro resultado
		 //Realizar a divisão dos dois números:
		 resultado = num1 / num2
		 escreva("A divisão dos números é:",resultado  ,"\n" )
     }
     
	funcao inicio()
	{
		escreva("Entre com um número:")
		leia(val1)
		escreva("Digite outro número:")
		leia(val2)
          somar(val1,val2)
          subtracao(val1,val2)
		mutiplicacao(val1,val2)
		divisao(val1,val2)
		somar(10,10)
	}

}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 907; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */