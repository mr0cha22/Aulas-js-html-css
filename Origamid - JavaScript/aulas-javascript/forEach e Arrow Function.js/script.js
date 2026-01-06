const imgs = document.querySelectorAll('img')

let i = 0 

  //Com função 

imgs.forEach(function(item){
     //console.log(item)
});

  //Sem função 

imgs.forEach((item) => {
    //console.log(item)
});


//Forma normal

imgs.forEach(function(item){
    //  console.log(item)
});

//Forma curta

// imgs.forEach(() =>console.log(item));


//Mostre no console cada paragrafo do site
const paragrafos = document.querySelectorAll('p')
console.log(paragrafos);

paragrafos.forEach((item)=>
    console.log(item)
);

//Mostre o texto dos paragrafo no console

paragrafos.forEach((item)=>
    console.log(item.innerText)
);

// como corrigir os erros abaixo:

imgs.forEach((item) => {
    //console.log(item)
});

imgs.forEach(() => {
    console.log(i++)
});

imgs.forEach(() => i++);

