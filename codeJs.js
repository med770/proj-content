

let container = document.querySelector('.container') ; 
let inputs = document.querySelectorAll('input') ; 
let textArea = document.querySelector('textarea')  ; 
let btn = document.getElementById('btn') ; 

let objInfo = {
    Firstname: '',
    lastName: '' ,
    Email : '' , 
    message: '' ,
}


function info(){  
    if (inputs.values() !== '' && textArea.value !== '') {
        for (let i = 0; i <= 3; i++) { 
        if (i === 0) { 
            objInfo.Firstname = inputs[i].value
            inputs[i].value = '' ;  
        }
        if (i === 1) { 
            objInfo.lastName= inputs[i].value
            inputs[i].value = '' ;  

        } 
        if (i === 2) { 
            objInfo.Email = inputs[i].value
            inputs[i].value = '' ;  
        }

        if (i === 3) { 
            objInfo.message = textArea.value ;
            textArea.value = ''  ;  
        }  
    } 
    alert('thanks for write your dates') ;
    } 
    else{
       alert('أدخل البيانات  أماكن  الفارغة')
    } 
}





btn.addEventListener('click' , info)
