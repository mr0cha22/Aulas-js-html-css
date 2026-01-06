programa
{
	inclua biblioteca Util--> U
	
	inteiro matriz[10][10]
	inteiro lin, col, soma = 0
	funcao inicio()
	{
		//Prencher a amtriz com os números aleatorios
		para (lin = 0; lin < 10; lin++) {
			para (col = 0; col < 10; col++){
				matriz[lin][col] = U.sorteia(10, 99)
			}
		}
          //Mostrar a matriz na tela em formato tabular
		para (lin = 0; lin < 10; lin++) {

			para (col = 0; col < 10; col++){
				se(col < 9 ) {
					escreva(matriz[lin][col] + "  ")
				}
				senao {
				escreva(matriz[lin][col] + " \n")
			}	
		}
	 }
	// Somatorio da matriz
	para (lin = 0; lin < 10; lin++) {
		para (col = 0; col < 10; col++){
			soma += matriz[lin][col]
		}
	}
	escreva("\nSomatório: " + soma)
}}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 705; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = {matriz, 5, 9, 6};
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */