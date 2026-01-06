const menu = document.querySelector('.menu');

// console.log(menu.classList);

menu.classList.add('ativo' , 'teste');

menu.classList.remove('azul');

menu.classList.toggle('azul');

if (menu.classList.contains('azul')) {

    menu.classList.add('possui-azul');
}

else{

     menu.classList.add('não-possui-azul');
}


const animais = document.querySelector('.animais');

// console.log(animais.attributes);



animais.className; // string com o nome das classes
animais.className = 'azul'; // substitui completamente a string
animais.className += ' vermelho'; // adiciona vermelho à string

animais.attributes = 'class="ativo"'; // não funciona, read-only
