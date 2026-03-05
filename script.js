/* Animation Start State */
.name,
.title{
    opacity:0;
    transform:translateY(50px);
    transition:all 1s ease;
}

/* When Active */
.show{
    opacity:1;
    transform:translateY(0);
}
window.addEventListener("DOMContentLoaded", () => {

    const name = document.querySelector(".name");
    const title = document.querySelector(".title");

    setTimeout(() => {
        name.classList.add("show");
    }, 300);

    setTimeout(() => {
        title.classList.add("show");
    }, 800);

});


const words = ["Web Development", "App Development"];
let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect(){
    currentWord = words[wordIndex];
    
    if(isDeleting){
        letterIndex--;
    }else{
        letterIndex++;
    }

    document.getElementById("typing").textContent =
        currentWord.substring(0, letterIndex);

    if(!isDeleting && letterIndex === currentWord.length){
        setTimeout(() => isDeleting = true, 1000);
    }
    else if(isDeleting && letterIndex === 0){
        isDeleting = false;
        wordIndex++;
        if(wordIndex === words.length){
            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

document.addEventListener("DOMContentLoaded", typeEffect);
function toggleMenu(){
    const menu = document.getElementById("sideMenu");
    if(menu.style.left === "0px"){
        menu.style.left = "-250px";
    }else{
        menu.style.left = "0px";
    }
}


window.addEventListener("load", function(){

    const texts = document.querySelectorAll(".thank-text, .thank-end");

    texts.forEach((el, index)=>{
        setTimeout(()=>{
            el.classList.add("show-pop");
        }, 500 * (index + 1));
    });

});

window.addEventListener("load", function(){

    const texts = document.querySelectorAll(".thank-text, .thank-end");

    texts.forEach((el, index)=>{
        setTimeout(()=>{
            el.classList.add("show-pop");
        }, index * 600); // delay between pops
    });

});