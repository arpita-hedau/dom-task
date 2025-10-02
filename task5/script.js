let h1 = document.querySelector("#part-1 h1")
let hidden = document.querySelector("#hidden-side")
let img = document.querySelector(".part-1 img")
let ifrm = document.querySelector(".part-1 iframe")
img.addEventListener("click",function(){
   img.style.display="none";
   ifrm.style.display="flex";
})

// let img2 = document.querySelector(".img2")
// let ifrm2 = document.querySelector(".part-1 .iframe2")
// img2.addEventListener("click",function(){
//    img2.style.display="none";
//    ifrm2.style.display="flex"
// })


// let img3 = document.querySelector(".img3")
// let ifrm3 = document.querySelector(".part-1 .iframe3")
// img3.addEventListener("click",function(){
//    img3.style.display="none";
//    ifrm3.style.display="flex"
// })


flag =0
h1.addEventListener("click",function(){
   if(flag==0){
    console.log("hello")
    hidden.style.left='0%'
    flag=1
   }
   else{
    console.log("not hello")
    hidden.style.left='-20%'
    flag=0
   }
})

