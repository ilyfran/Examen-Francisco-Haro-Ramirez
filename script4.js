document.getElementById("mostrarContenido").addEventListener("click", function(){

let color = document.getElementById("color").value;
let imagen = document.getElementById("imagen").files[0];
let audio = document.getElementById("audio").files[0];
let video = document.getElementById("video").files[0];

document.getElementById("muestraColor").style.backgroundColor = color;

if(imagen){
    let urlImagen = URL.createObjectURL(imagen);
    document.getElementById("visorImagen").src = urlImagen;
}

if(audio){
    let urlAudio = URL.createObjectURL(audio);
    document.getElementById("visorAudio").src = urlAudio;
}

if(video){
    let urlVideo = URL.createObjectURL(video);
    document.getElementById("visorVideo").src = urlVideo;
}

});