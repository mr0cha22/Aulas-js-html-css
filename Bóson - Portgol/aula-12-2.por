programa
{
	inclua biblioteca Util
	inteiro cont , quant
	
	funcao inicio()
	{
		escreva ("Para sair do programa tecla 0 " + "\n")
		enquanto(verdadeiro) {
			escreva("\nQunatos números deseja gerar? " + "\n")
			leia(quant)
			se (quant == 0) {
				pare
			}
			para( cont =1; cont <= quant; cont++) {
				escreva( Util.sorteia(1, 100) + " ")
				
			}
		}
	
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 346; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */