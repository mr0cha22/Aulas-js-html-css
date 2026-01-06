programa
{
	real soma , media
	inteiro i
	real notas[4]
	funcao inicio()
	{
		soma = 0 
		escreva("Digite as quatro notas do aluno para saber sua média9:\n")
		para (i=0 ; i < 4; i++){
			leia(notas [i])
			soma += notas[i]
			
		}
		media = soma /4
		limpa() 

		escreva("Sua média foi " + media +"\n")
		
          para (i=0 ; i < 4; i++){
			escreva(notas[i] + "\n")
	}
}}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 375; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */