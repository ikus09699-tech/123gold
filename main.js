let products = [
    {
        id: 1,
        title:"BESTSELLER",
        image:"./images/diamond.png",
        price:1200,
        desc:"Trendy models of our experts, for the love of your life selected"
    },
    {
        id: 2,
        title:"SOLITAIRE",
        image:"./images/diamond2.png",
        price:1500,
        desc:"Trendy models of our experts, for the love of your life selected",
    },
    {
        id: 3,
        title:"PLATINUM",
        image:"./images/diamond3.png",
        price:1700,
        desc:"Trendy models of our experts, for the love of your life selected",
    },
    {
        id: 4,
        title:"CHEAP",
        image:"./images/diamond4.png",
        price:1900,
        desc:"Trendy models of our experts, for the love of your life selected",
    },
]


let catigory = document.querySelector(".products")
let show = products.map((data) =>{
    return`
    <div class="csrt">
                <img src="${data.image}" alt="">
                <span class="name">${data.title}</span>
                <p>Trendy models of our experts, for the love of your life selected</p>
                <button>Discover now</button>
            </div>
    `;
});
catigory.innerHTML = show.join("");

let projects = [
    {
        id: 1,
        title:"123GOLD",
        image:"./images/diamond.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 2,
        title:"123GOLD",
        image:"./images/diamond3.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 3,
        title:"123GOLD",
        image:"./images/diamond2.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 4,
        title:"123GOLD",
        image:"./images/diamond4.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 5,
        title:"123GOLD",
        image:"./images/diamond.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    
]


let catigor = document.querySelector(".projects")
let shos = projects.map((data) =>{
    return`
    <div class="carts">
                <img src="${data.image}" alt="">
                <span class="name">${data.title}</span>
                <p>Gold 585 | 0,100 ct. | tw, si
€ 365,-</p>
            </div>
    `;
});
catigor.innerHTML = shos.join("");


let pop = [
    {
        id: 1,
        title:"123GOLD",
        image:"./images/diamond.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 2,
        title:"123GOLD",
        image:"./images/diamond3.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 3,
        title:"123GOLD",
        image:"./images/diamond2.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 4,
        title:"123GOLD",
        image:"./images/diamond4.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    {
        id: 5,
        title:"123GOLD",
        image:"./images/diamond.png",
        desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-",
    },
    
]


let catigorr = document.querySelector(".pop")
let shop = pop.map((data) =>{
    return`
    <div class="tot">
                <img src="${data.image}" alt="">
                <span class="name">${data.title}</span>
                <p>Gold 585 | 0,100 ct. | tw, si
€ 365,-</p>
            </div>
    `;
});
catigorr.innerHTML = shop.join("");

// ------------------------------------------
let open = document.querySelector(".open")
let close = document.querySelector(".close")
let modal = document.querySelector(".modal")

open.onclick = function ()  {
    modal.style.display = "block"
}
close.onclick = function ()  {
    modal.style.display = "none"
}