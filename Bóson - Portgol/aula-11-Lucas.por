programa
{
	inclua biblioteca Util
	
inteiro valoresARetornar[5]
inteiro numeroGerado


	funcao logico inclui (inteiro listaDeInteiros[], inteiro valorABuscar, inteiro tamanhoDaLista) {

		para (inteiro indice = 0; indice < tamanhoDaLista; indice++){
			se (listaDeInteiros[indice] == valorABuscar){
				retorne verdadeiro
			}
		}

		retorne falso
	}
	
	funcao inicio()
	{
		escreva("Gerar númeos da loteria.\n")

		logico existe = falso
		
		para(inteiro indice = 0; indice <= 4; indice++) {

			numeroGerado = Util.sorteia(1, 50) 

			existe = inclui(valoresARetornar, numeroGerado, 5)
			
			enquanto (existe) {
				escreva("\nExecutou, o número duplicado é:" + numeroGerado + "\n")
				numeroGerado = Util.sorteia(1, 50)
				existe = inclui(valoresARetornar, numeroGerado, 5)
			}
			
			valoresARetornar[indice] = numeroGerado
			
			escreva(numeroGerado + "\n")		
		}
	}
} 
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 880; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */