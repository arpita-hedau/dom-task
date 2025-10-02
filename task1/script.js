let h2 = document.querySelector("h2")
let h1 = document.querySelector("h1")
let h5 = document.querySelector("h5")
let h6 = document.querySelector("h6")
let btn = document.querySelector("button")
let trophy = document.querySelector("#trophy")
let record = document.querySelector("#record")


let team = [
  {
    shortName: "CSK",
    fullName: "Chennai Super Kings",
    primary: "yellow",
    secondary: "blue",
    record: 2,
  },

  {
    shortName: "RCB",
    fullName: "Royal Challengers Banglore",
    primary: "red",
    secondary: "white",
    record: 6,
  },

  {
    shortName: "KKR",
    fullName: "King K Ring",
    primary: "green",
    secondary: "pink",
    record: 5,
  },
  {
    shortName: "MI",
    fullName: "Mumbai Indains ",
    primary: "purple",
    secondary: "pink",
    record: 5,
  },
];

btn.addEventListener("click",function(){
    
     let a=Math.floor(Math.random()*team.length)
     h1.innerHTML=team[a].shortName
     h1.style.backgroundColor=team[a].primary
     h1.style.color=team[a].secondary
     trophy.innerHTML=team[a].fullName
     record.innerHTML=team[a].record


})


    
