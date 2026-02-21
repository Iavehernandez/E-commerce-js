console.log(document.querySelectorAll(".btn_añadir"));
console.log("Hello world!");



// ---------------- Seleccionar elementos ----------------------

const title = document.getElementById(txt); //Sirve para obtener un id de un html
console.log(title);

const image = document.getElementsByClassName("logo"); //Genera un array de todas las clases que le proporcionamos
console.log(image);

const tags = document.getElementsByTagName("section"); //Genera un array con todas las etiquetas que pedimos en epsecífico
console.log(tags[6]);

const elem = document.querySelectorAll(".logo") //Selecciona la clase de una etiqueta css
console.log(elem);

//----------------- Crear elementos y agregar atributos -------------

const parent = document.querySelector(".products");
const newElem = document.createElement("section"); //Crea un nuevo elemento etiqueta en html
newElem.setAttribute("class", "new"); // Añade una clase al elemento creado newElem

parent.append(newElem); // Añade el nuevo elemento creado 

// ---------------- Atrubuttes ---------------------------------------

const logo = document.querySelector(".header__logo");
//logo.setAttribute("src", "./img/jersey-nike-nfl-chiefs-patrick-mahomes-15-home-game-is-67NW-KCGH-7GF-2NA-2.png");
console.log(logo.getAttribute("src"));
console.log(logo.hasAttribute("src"));

//logo.removeAttribute("src");

if (logo.hasAttribute("src")){
   // alert("tiene src");
}

//----------------- Classes de Css ---------------------------------

const parent2 = document.querySelector(".products");
const parent3 = parent2.firstElementChild;
const price = parent3.lastElementChild;

price.classList.add("red");
price.classList.replace("red", "blue");

price.classList.remove("blue");

//----------------- Modificar texto -------------------------

    const button = document.getElementsByTagName("button");
 //   console.log(button.innerText);

 //   button[0].innerText = "BUY";

//------------------- Modificar Style

console.log(button[0].style);
//button[0].style.backgroundColor = "red";


// ------------------- Eventos -------------------------------


//Convierte un boton en otro color al dar click 
const elemButton = document.querySelector(".cart");
const buyButton = elemButton.lastElementChild;
console.log(buyButton);
buyButton.addEventListener("click", () => {
    buyButton.classList.toggle("toogle");
});

//Remover articulos del carrito 

const iconRemove = document.querySelectorAll(".remove");
console.log(iconRemove);

iconRemove.forEach(elem => {
    elem.addEventListener("click", () =>{
        const elemParent = elem.parentElement;
        elemParent.remove();
    })
});

    // Mostrar el carrito

    const header = document.querySelector("header");
    const cartIcon = header.lastElementChild;
    console.log(cartIcon);
    const cart = document.querySelector(".cart");

    cartIcon.addEventListener("click", () => {
        cart.classList.toggle("show");
    });

// Transparencia de imágen

const product = document.querySelectorAll(".mouse");

product.forEach(product => {
    product.addEventListener("mouseenter", () => {
        product.style.opacity = ".5";
    });
    
    product.addEventListener("mouseleave", () => {
        product.style.opacity = "1";
    });  

});

//Mostrar carrito 
const headerMenu = document.querySelector("header");
const menuIcon = header.firstElementChild;
console.log(menuIcon);
const menu = document.querySelector(".menu");

menuIcon.addEventListener("click", () => {
        menu.classList.toggle("show_cart");
});

const menuItem = document.querySelector(".menu");
const closeIcon = menuItem.firstElementChild;
console.log(closeIcon);

closeIcon.addEventListener("click", () => {
    menu.classList.toggle("show_cart");
});

// Añadir productos al carrito 
const productos = [
    {id: 1, nombre: "Jersey", precio:"$2,000"},
    {id: 2, nombre: "Chamarra", precio:"2,000"},
    {id: 3, nombre: "Tenis", precio:"2,000"},
    {id: 4, nombre: "Jersey", precio:"2,000"},
    {id: 5, nombre: "Chamarra", precio:"2,000"},
    {id: 6, nombre: "Tenis", precio:"2,000"},
    {id: 7, nombre: "Jersey", precio:"2,000"},
    {id: 8, nombre: "Chamarra", precio:"2,000"},
    {id: 9, nombre: "Tenis", precio:"2,000"},
    {id: 10, nombre: "Jersey", precio:"2,000"},
]

const carrito = [];


        
        const botones = document.querySelectorAll(".btn_añadir");
        botones.forEach((boton, index ) =>{
                boton.addEventListener("click", () =>{
                        carrito.push(productos[index]);
                        mostrarCarrito();
                });
        });

function mostrarCarrito(){
    const lista = document.querySelector(".cart__items");
    lista.innerHTML = "";
    //Limpia el carrito antes de mostrarlo
    while (lista.firstChild){
        lista.removeChild(lista.firstChild);
    } 

    carrito.forEach(item =>{
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - ${item.precio}`;
        lista.appendChild(li)
    });


const contador = document.querySelector(".count");
contador.textContent = carrito.length;
}

//Contador de productos 


