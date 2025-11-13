document.addEventListener("DOMContentLoaded", function() {
  const enlace = document.getElementById("video-link");
  enlace.addEventListener("click", function() {
    alert("Serás redirigido al video en YouTube.");
  });
});

let usuarios = [
  { id: 1, nombre: "Ana", correo: "ana@mail.com", edad: 22 },
  { id: 2, nombre: "Luis", correo: "luis@mail.com", edad: 25 }
];

const tabla = document.getElementById("tablaUsuarios");
const form = document.getElementById("formUsuario");

function mostrarUsuarios() {
  tabla.innerHTML = "";
  usuarios.forEach(u => {
    tabla.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td>${u.edad}</td>
        <td>
          <button onclick="editar(${u.id})">Editar</button>
          <button onclick="eliminar(${u.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("id").value;
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const edad = parseInt(document.getElementById("edad").value);

  if (id) {
    const usuario = usuarios.find(u => u.id == id);
    usuario.nombre = nombre;
    usuario.correo = correo;
    usuario.edad = edad;
  } else {
    const nuevo = { id: Date.now(), nombre, correo, edad };
    usuarios.push(nuevo);
  }

  form.reset();
  mostrarUsuarios();
});

function editar(id) {
  const u = usuarios.find(u => u.id == id);
  document.getElementById("id").value = u.id;
  document.getElementById("nombre").value = u.nombre;
  document.getElementById("correo").value = u.correo;
  document.getElementById("edad").value = u.edad;
}

function eliminar(id) {
  usuarios = usuarios.filter(u => u.id != id);
  mostrarUsuarios();
}

mostrarUsuarios();