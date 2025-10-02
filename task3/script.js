let box = document.querySelector("#box")
let btn = document.querySelector("button")

let flag = 0

btn.addEventListener("click",function(){
    if(flag == 0){
        box.style.backgroundColor="yellow"
        btn.innerHTML="OFF"
        flag=1
    }else{
         box.style.backgroundColor="transparent"
        btn.innerHTML="ON"
        flag=0
    }
})