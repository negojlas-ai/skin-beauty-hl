// Credenciales
const USER="12345";
const PASS="12345";

// Cargar imágenes en la página principal
window.onload=()=>{

for(let i=1;i<=7;i++){

const img=localStorage.getItem("servicio"+i);

if(img && document.getElementById("img"+i)){
document.getElementById("img"+i).src=img;
}

}

}

// Login
function login(){

const u=document.getElementById("usuario").value;
const p=document.getElementById("clave").value;

if(u===USER && p===PASS){

document.getElementById("login").style.display="none";
document.getElementById("panel").style.display="block";

}else{

document.getElementById("mensaje").innerHTML="Credenciales incorrectas";

}

}

// Guardar imágenes
function guardar(){

for(let i=1;i<=7;i++){

const archivo=document.getElementById("file"+i).files[0];

if(archivo){

const lector=new FileReader();

lector.onload=(e)=>{

localStorage.setItem("servicio"+i,e.target.result);

}

lector.readAsDataURL(archivo);

}

}

alert("Imágenes guardadas correctamente");

}