// function handleClick(){
//     const element = document.getElementById("first");
//     element.textContent = "Aj hi patake phutege"
// }

// const element = document.getElementById("first");

// element.addEventListener('click',() => {
//     element.textContent  = "Strike is Coming";
// })
// element.addEventListener('click',() => {
//     element.style.color  = "lightpink";
// })


// let a = {
//     greet:function(value){
//         console.log("Hello", value);        
//     }
// }

// a.greet(10);
// a.greet(20);


// const child1 = document.getElementById("child1");
// child1.addEventListener('click',() => {
//     child1.textContent  = "I am First";
// })

// const parent = document.getElementById("parent");
// for(let child of parent.children){
//         child.addEventListener('click',() => {
//         child.textContent  = "I am clicked";
//     })
// }

const grandparent = document.getElementById("grandparent");
    grandparent.addEventListener('click',() => {
    console.log("grandparent is clicked");
},true)
const parent = document.getElementById("parent");
    parent.addEventListener('click',() => {
    console.log("parent is clicked");
},true)
const child = document.getElementById("child");
    child.addEventListener('click',() => {
    console.log("child is clicked");
},true)
