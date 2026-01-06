 const img = document.querySelector('img');

 // boa pratica
function callback() {
    console.log('clicou')
}

img.addEventListener('click', callback)


//img.addEventListener('click', function (){ 
// console.log('clicou')
//});

 console.log(img)