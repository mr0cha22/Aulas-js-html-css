programa
{
	inteiro num , pos
	inteiro vet[3]
	
	funcao inicio()
	{    
	     //Criar um array e preencher
	     para(inteiro i = 0; i < 3; i++){
	     	escreva("Digite um valor:\n")
	     	leia(vet[i])
	     }

		 // VAlor a pesquisar
		 escreva("Qual valor quer pesquisar?" + " ")
		 leia(num)
		 pos = 0 

		 ///Pesquisa linear no array
		 enquanto(pos <2  e (vet[pos] != num)) {
		 	pos++
		 }

		 se(vet[pos] == num){
		 	escreva("\nNúmero encontrado no vetor!\n")
		     escreva("\nO número foi encontrado na posição:" + pos + "\n")
		 }
		 
		 senao {
		 	escreva("\nNúmero não encontrado no vetor...\n")
		 }
		  
	}     
	
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 240; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = {vet, 4, 9, 3};
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */