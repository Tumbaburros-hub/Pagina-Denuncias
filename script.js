```javascript
const formulario =
document.getElementById("formulario");

const lista =
document.getElementById("denuncias");

const panel =
document.getElementById("panel");

let denuncias =
JSON.parse(
localStorage.getItem("denuncias")
) || [];

mostrarDenuncias();

formulario.addEventListener(
"submit",
function(e){

e.preventDefault();

const nombre =
document.getElementById("nombre").value;

const mensaje =
document.getElementById("mensaje").value;

const nuevaDenuncia = {

nombre: nombre,
mensaje: mensaje

};

denuncias.push(nuevaDenuncia);

localStorage.setItem(
"denuncias",
JSON.stringify(denuncias)
);

mostrarDenuncias();

formulario.reset();

alert("Denuncia enviada");

}
);

function mostrarDenuncias(){

lista.innerHTML = "";

denuncias.forEach(function(denuncia){

const li =
document.createElement("li");

li.innerHTML =

"<b>" +
(denuncia.nombre || "Anónimo") +
"</b><br><br>" +
denuncia.mensaje;

lista.appendChild(li);

});

}

const botonBorrar =
document.getElementById("borrar");

botonBorrar.addEventListener(
"click",
function(){

localStorage.removeItem(
"denuncias"
);

denuncias = [];

mostrarDenuncias();

alert("Denuncias borradas");

}
);


```
```javascript
const panelBtn =
document.getElementById("panelBtn");

panelBtn.addEventListener(
"click",
function(){

const contraseña =
prompt("Ingresa la contraseña");

if(contraseña === "STEVE123"){

panel.style.display = "block";

}else{

alert("Contraseña incorrecta");

}

}
);
```
