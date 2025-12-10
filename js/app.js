// Login simple
const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("login-section");
const navbar = document.getElementById("navbar");


loginForm.addEventListener("submit", (e) => {
e.preventDefault();
const user = usuario.value;
const pass = password.value;


if (user === "admin" && pass === "1234") {
loginSection.classList.add("hidden");
navbar.classList.remove("hidden");
} else {
alert("Datos incorrectos");
}
});


// Navegación
const views = document.querySelectorAll(".view");


document.querySelectorAll("nav button[data-view]").forEach((btn) => {
btn.addEventListener("click", () => {
views.forEach((v) => v.classList.add("hidden"));
document.getElementById(btn.dataset.view).classList.remove("hidden");
});
});


document.getElementById("logout").onclick = () => location.reload();


// Carrito y catálogo
const catalogo = [
{ nombre: "Baño", precio: 20 },
{ nombre: "Corte", precio: 15 },
{ nombre: "Juguete", precio: 10 }
];


const contCatalogo = document.getElementById("catalogo");
const listaCarrito = [];


catalogo.forEach((item, index) => {
const div = document.createElement("div");
div.innerHTML = `${item.nombre} - $${item.precio} <button data-id="${index}">Comprar</button>`;
contCatalogo.append(div);
});


contCatalogo.addEventListener("click", (e) => {
if (e.target.tagName === "BUTTON") {
const id = e.target.dataset.id;
listaCarrito.push(catalogo[id]);
renderCarrito();
}
});


function renderCarrito() {
const ul = document.getElementById("listaCarrito");
ul.innerHTML = "";
let total = 0;


listaCarrito.forEach((item) => {
total += item.precio;
const li = document.createElement("li");
li.textContent = `${item.nombre} - $${item.precio}`;
ul.append(li);
});


document.getElementById("totales").textContent = `Total: $${total}`;
}