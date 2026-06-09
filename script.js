const formulario =
document.getElementById("formulario")

const lista =
document.getElementById("denuncias")

let denuncias =
JSON.parse(
localStorage.getItem("denuncias")
) || []

mostrarDenuncias()

formulario.addEventListener(
"submit",

function(e){

e.preventDefault()

const nombre =
document.getElementById("nombre").value

const mensaje =
document.getElementById("mensaje").value

const nuevaDenuncia = {

nombre,
mensaje

}

denuncias.push(
nuevaDenuncia
)

localStorage.setItem(
"denuncias",
JSON.stringify(denuncias)
)

mostrarDenuncias()

formulario.reset()

alert("Denuncia enviada")

}
)

function mostrarDenuncias(){

lista.innerHTML = ""

denuncias.forEach(
function(denuncia){

const li =
document.createElement("li")

li.innerHTML = `

<b>${denuncia.nombre || "Anónimo"}</b>
<br>
${denuncia.mensaje}

`

lista.appendChild(li)

}
)

}