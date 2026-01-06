programa
{
	inteiro a, b ,c, delta 
	
	funcao inicio()
	{
		escreva("Cálculo do Δ de uma equação do segungo grau\n")
		escreva("\nDigite o valor de a:\n ")
		leia(a)
		escreva("Digite o valor de b:\n ")
		leia(b)
		escreva("Digite o valor de c:\n ")
		leia(c)
		escreva("Equação: " + a + "x² + " + b + "x +" + c + " = 0")

		// calculo de delta:
		delta = b * b - 4 * a * c
		escreva("\nO Δ da equação é:" , delta)
		
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 130; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */