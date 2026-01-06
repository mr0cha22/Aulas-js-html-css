programa
{
	real media
	real n1 , n2
	inteiro faltas
	
	funcao inicio()
	{    
	     escreva("Quantas faltas você teve nessa diciplina?" , "\n")
	     leia(faltas)

	  
	     
		escreva("Entre com a primeira nota:")
		leia(n1)
		escreva("Entre com a segunda nota:")
		leia(n2)

		media = (n1 + n2) / 2
		
           
		se(media >= 7 e faltas < 10) {
			escreva("Resultado: Aprovado!" ,"\n")
		}
		senao se(media >= 5 e faltas < 10) {
			escreva("Resutado: Recuperação...", "\n")
		}
		
		senao{
			escreva("Resutado: Reprovado.", "\n")
		}
		
		escreva("Sua nota média foi:" , + media)
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 283; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */