programa
{
	inclua  biblioteca Util 
	inclua  biblioteca Texto --> t
	inclua  biblioteca Calendario --> c
	inclua  biblioteca Matematica --> m

	cadeia nome
	inteiro idd
	inteiro resutado
	
	funcao inicio()
	{    
	    // escreva("O valor de PI é:" , m.PI)
		escreva("\nDigite seu nome:")
		leia(nome)
		escreva("\n" + t.caixa_alta(nome),"\n")
		
		escreva("\nEm que ano você nasceu?", "\n")
		leia(idd)
		
		//calculo de idade
		resutado =  c.ano_atual() - idd
		escreva("Você tem: ",resutado," anos de idade")
		
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 496; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */