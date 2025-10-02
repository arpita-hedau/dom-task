let full = document.querySelector("#full")
let menu = document.querySelector("#menu")
let flag=0

menu.addEventListener("click",function(){
    if(flag == 0){
        full.style.right="0%"
        menu.innerHTML='<i class="ri-close-fill"></i>'
        flag=1
    }
    else{
        full.style.right="-50%"
        menu.innerHTML='<i class="ri-menu-3-line"></i>'
        flag=0
    }


})