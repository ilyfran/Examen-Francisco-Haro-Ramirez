document.getElementById("mostrarPDF").addEventListener("click", function(){

let fecha = document.getElementById("fecha").value;
let archivo = document.getElementById("archivoPDF").files[0];

console.log("Fecha seleccionada:", fecha);

if(!archivo){
    alert("Por favor selecciona un archivo PDF");
    return;
}

let url = URL.createObjectURL(archivo);

document.getElementById("visorPDF").src = url;

});