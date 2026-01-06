// Verifique a distância da primeira imagem
// em relação ao topo da página
 const img = document.querySelector('img');
 const imgTop =  img.offsetTop;
 console.log(imgTop);
 
// Retorne a soma da largura de todas as imagens

function somaimgs ( ) {

    const imgs = document.querySelectorAll('img')
    let soma = 0;  
    imgs.forEach((imgs) =>{
        soma = soma + imgs.offsetWidth;


});
console.log(soma)
}
window.addEventListener('load' , function() {
     somaimgs()
})
// window.onload = function(){
//     somaimgs();
// }

console.log(imgs)

// Verifique se os links da página possuem

const links = document.querySelectorAll('a');

links.forEach((link) =>{
    const linkwhidth = link.offsetWidth;
    const linkheight = link.offsetHeight;
    if ( linkwhidth > 48 && linkheight > 48){
        console.log(link, ' Possui boa acessibilidade')
    }
    else {
        console.log(link , ' Não possui boa acessibilidade')
    }
        
});

// o mínimo recomendado para telas utilizadas
// com o dedo. (48px/48px de acordo com o google)

// Se o browser for menor que 720px,
// adicione a classe menu-mobile ao menu
