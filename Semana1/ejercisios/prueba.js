// Busca el elemnto por su id
const content = document.getElementById("container");
console.log(content)

// query selector toma una clase
//  atraves de un selector css devuelve el primer
//  elemnto que coinicda
const firstParragraph = document.querySelector(".tittle")
console.log(firstParragraph)

// con este el selector agarra todas las clases no el primero
const allParagraphs = document.querySelectorAll(".tittle");
console.log(allParagraphs)

// esto es para manipular el boton desde el code
const button = document.getElementById("changetittle");

// Cambia el texto al hacer click 
button.addEventListener("click",  ()=> {
    firstParragraph.textContent = "holaaaa";
    firstParragraph.style.color ="red";
    firstParragraph.style.fontSize ="100px";
})

firstParragraph.addEventListener("mouseout", () => {
    firstParragraph.style.backgroundColor = "green";
})

firstParragraph.addEventListener("mouseover", () => {
    firstParragraph.style.backgroundColor = "white";
})

