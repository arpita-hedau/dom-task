// let cursor = document.querySelector("#cursor")
// let h1 = document.querySelector("h1")

// document.addEventListener('mousemove',function(dets){
//     cursor.style.left=dets.x+'px'
//     cursor.style.top=dets.y+'px'
// })

// h1.addEventListener('mousemove',function(){
//     cursor.style.scale=3
    
// })
// h1.addEventListener('mouseleave',function(){
//     cursor.style.scale=1
// })

//  let h1 = document.querySelector("h1")

// document.addEventListener('keyup',function(dets){
//     console.log("hello")
//     h1.innerHTML=dets.code
// })
let img1 = document.querySelector('.img1')
let img2 = document.querySelector('.img2')
let num = 0
let rot = 0

document.addEventListener('keyup',function(dets){
    if(dets.code=='ArrowRight'){
        num += 10;
        img1.style.left= num +'px';
    }
    // if(dets.code=='ArrowLeft'){
    //     num -= 10;
    //     img1.style.left= num +'px';
    // }
    if(dets.code=='Enter'){
        num += 45;
        img1.style.rotate= rot +'deg';
    }
    if(dets.code=='ArrowLeft'){
        num += 10;
        img2.style.right= num +'px';
    }

     
})