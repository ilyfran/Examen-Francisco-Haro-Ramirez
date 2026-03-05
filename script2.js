document.getElementById("cargar").addEventListener("click", function(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let archivo = document.getElementById("archivo").files[0];

console.log("Email:", email);
console.log("Password:", password);

if(!archivo){
    alert("Por favor selecciona un archivo .txt");
    return;
}

let lector = new FileReader();

lector.onload = function(e){

let contenido = e.target.result;

console.log("Contenido del archivo:");
console.log(contenido);

document.getElementById("contenidoArchivo").textContent = contenido;

};

lector.readAsText(archivo);

});