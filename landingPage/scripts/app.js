'use strict';
console.log('test');
console.log('test');
const headerBtn = document.querySelector('.header__icon');
const navMenu = document.querySelector('.nav__menu');
const icon = document.querySelector('.header__icon i')
headerBtn.addEventListener('click',function(){
    if(icon.classList.contains('fa-bars')){
        navMenu.style.left = '0';  
        
         icon.classList = 'fa fa-times';

    }  else {
         navMenu.style.left = '-256px';  
icon.classList = 'fa fa-bars';
        
    }

   
})

