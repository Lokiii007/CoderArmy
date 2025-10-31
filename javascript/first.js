const newElement = document.createElement("h2");
newElement.textContent =  " Strike is Coming";
newElement.id = "second"

// select Element

const element = document.getElementById("first");
element.after(newElement);

// element.before(newElement)

const newElement2 = document.createElement('h3')
newElement2.textContent = "Diwali nikal gai"
newElement2.id = "third";
newElement2.className = "diwali";

newElement2.style.color = "lightpink"

newElement.before(newElement2);

console.log(newElement2);


// const list = document.createElement("li")
// list.textContent = "Milk"
// const list2 = document.createElement("li")
// list2.textContent = "Cake"
// const list3 = document.createElement("li")
// list3.textContent = "Halwa"
// const list4 = document.createElement("li")
// list4.textContent = "Paneer"

// const unorderElement = document.getElementById("listing")
// unorderElement.append(list,list2);
// unorderElement.prepend(list3);  
// list.after(list4);  



const arr = ["Milk" ,"Halwa" , "Paneer" , "Tofu", "Tea"];

const unorderElement = document.getElementById("listing");
const fragment = document.createDocumentFragment();

for(let food of arr){
    const list = document.createElement("li");
    list.textContent = food;
    fragment.append(list);
}
unorderElement.append(fragment);

const s1 = document.getElementById("first");
s1.remove();




