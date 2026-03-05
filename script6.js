document.getElementById("buscar").addEventListener("click", function(){

let texto = document.getElementById("busqueda").value.toLowerCase();
let resultados = document.getElementById("resultados");

resultados.innerHTML = "";

let paginas = [
    {id:"p1", nombre:"index.html"},
    {id:"p2", nombre:"pagina2.html"},
    {id:"p3", nombre:"pagina3.html"},
    {id:"p4", nombre:"pagina4.html"},
    {id:"p5", nombre:"pagina5.html"},
    {id:"p6", nombre:"pagina6.html"},
    {id:"p7", nombre:"pagina7.html"}
];

paginas.forEach(function(pagina){

let contenido = document.getElementById(pagina.id).contentDocument.body.innerText.toLowerCase();

if(contenido.includes(texto)){

let resultado = document.createElement("p");

resultado.innerHTML = "La palabra aparece en <b>" + pagina.nombre + "</b>";

resultados.appendChild(resultado);

}

});

if(resultados.innerHTML === ""){
resultados.innerHTML = "No se encontró la palabra en las páginas.";
}

});