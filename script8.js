let articulos = [
{nombre:"jugo", precio:5},
{nombre:"galletas", precio:8},
{nombre:"aguacate", precio:12},
{nombre:"agua", precio:15},
{nombre:"crema", precio:18},
{nombre:"lechuga", precio:20},
{nombre:"huevo", precio:22},
{nombre:"naranja", precio:25},
{nombre:"fresas", precio:28},
{nombre:"mango", precio:30},
{nombre:"pepino", precio:32},
{nombre:"uvas", precio:35},
{nombre:"leche", precio:38},
{nombre:"harina", precio:40},
{nombre:"aceite", precio:42},
{nombre:"platano", precio:45},
{nombre:"papaya", precio:48},
{nombre:"croquetas", precio:50},
{nombre:"cerillos", precio:52},
{nombre:"televisor", precio:55},
{nombre:"videojuego", precio:58},
{nombre:"sofa", precio:60},
{nombre:"camara", precio:62},
{nombre:"sandia", precio:65},
{nombre:"pitaya", precio:68},
{nombre:"azucar", precio:70},
{nombre:"dulces", precio:72},
{nombre:"vino", precio:75},
{nombre:"pan", precio:78},
{nombre:"chocolate", precio:80},
{nombre:"pavo", precio:82},
{nombre:"pollo", precio:85},
{nombre:"filete", precio:88},
{nombre:"laptop", precio:90},
{nombre:"telefono", precio:92},
{nombre:"alberca", precio:95},
{nombre:"naipes", precio:98},
{nombre:"scrable", precio:100},
{nombre:"vasos", precio:105},
{nombre:"cucharas", precio:110},
{nombre:"platos", precio:115},
{nombre:"bandejas", precio:120},
{nombre:"camiseta", precio:125},
{nombre:"falda", precio:130},
{nombre:"pantalón", precio:135},
{nombre:"calcetas", precio:140},
{nombre:"pulsera", precio:145},
{nombre:"bañador", precio:150},
{nombre:"sombrilla", precio:155},
{nombre:"pecera", precio:160},
{nombre:"jabón", precio:165},
{nombre:"pasta", precio:170},
{nombre:"pastel", precio:175},
{nombre:"disco duro", precio:180},
{nombre:"teclado", precio:185}
];

function mostrarArticulos(lista){

let contenedor = document.getElementById("listaArticulos");
contenedor.innerHTML = "";

lista.forEach(function(articulo){

let div = document.createElement("div");
div.className="articulo";
div.innerHTML = articulo.nombre + "<br>Precio: $" + articulo.precio;

contenedor.appendChild(div);

});

}

mostrarArticulos(articulos);

document.getElementById("filtrar").addEventListener("click",function(){

let min = parseFloat(document.getElementById("min").value);
let max = parseFloat(document.getElementById("max").value);

let filtrados = articulos.filter(function(a){

return (!min || a.precio >= min) && (!max || a.precio <= max);

});

mostrarArticulos(filtrados);

});