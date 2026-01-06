function initTabNav(){
    const tabMenu = document.querySelectorAll('.js-tabmenu li ')
    const tabContent = document.querySelectorAll('.js-tabcontent section')
    tabContent[0].classList.add('ativo')

    if(tabMenu.length && tabContent.length){
    function activeTab(index){
        tabContent.forEach((section) => {
            section.classList.remove("ativo");
        });
        tabContent[index].classList.add('ativo');
    }
    tabMenu.forEach((itemMenu , index) => {
        itemMenu.addEventListener('click' ,() => {
            activeTab(index);
        });
    });
}
}
initTabNav();

function initAccordion(){
    
    const accordionList = document.querySelectorAll('.js-accordion dt');
    const ative = 'ativo'
    if (accordionList.length){
    accordionList[0].classList.add('ative')
    accordionList[0].nextElementSibling.clessList.add('ative')

    function activeAccordion(event){
        this.classList.toggle('ative')
        this.nextElementSibling.classList.toggle('ative')
    }

    accordionList.forEach ((item) => {
    item.addEventListener('click', activeAccordion)
    });
 }
}

initAccordion();