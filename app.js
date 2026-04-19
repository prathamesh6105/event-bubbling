//1.> Event Bubbling
let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", ()=>{
    console.log("div was clicked:");
});

ul.addEventListener("click", (event)=>{
    event.stopPropagation();   // yehh rokta hai; mtlb sirf ul ko click krenge to ul was clicked aayega
    console.log("ul was clicked:");
});

for(li of lis){
    li.addEventListener("click", (event)=>{
        event.stopPropagation();
        console.log("li was clicked:");
    });
}
