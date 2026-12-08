const API = '/api/inscripciones';
const form = document.getElementById('form-inscripcion');
const inputId = document.getElementById('id');
const inputNombre = document.getElementById('nombre');
const inputCorreo = document.getElementById('correo');
const inputGrupo = document.getElementById('grupo');
const selectClub = document.getElementById('club');
const btnSubmit = document.getElementById('btn-submit');
const btnCancelar = document.getElementById('btn-cancelar');
const tablaBody = document.getElementById('tabla-body');

async function cargarTabla() {
  const res = await fetch(API);
  const registros = await res.json();
  tablaBody.innerHTML = '';

  registros.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.nombre}</td>
      <td>${item.correo}</td>
      <td>${item.grupo}</td>
      <td>${item.club}</td>
      <td>${new Date(item.fecha_registro).toLocaleDateString()}</td>
      <td>
        <button onclick='editar(${JSON.stringify(item)})'>Editar</button>
        <button onclick="eliminar(${item.id})">Eliminar</button>
      </td>
    `;
    tablaBody.appendChild(tr);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    nombre: inputNombre.value.trim(),
    correo: inputCorreo.value.trim(),
    grupo: inputGrupo.value.trim(),
    club: selectClub.value
  };

  const id = inputId.value;
  const res = await fetch(id ? `${API}/${id}` : API, {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    limpiarFormulario();
    cargarTabla();
  } else {
    const err = await res.json();
    alert(err.error || 'Error al guardar');
  }
});

function editar(item) {
  inputId.value = item.id;
  inputNombre.value = item.nombre;
  inputCorreo.value = item.correo;
  inputGrupo.value = item.grupo;
  selectClub.value = item.club;
  btnSubmit.textContent = 'Actualizar';
  btnCancelar.style.display = 'inline-block';
}

btnCancelar.addEventListener('click', limpiarFormulario);

function limpiarFormulario() {
  form.reset();
  inputId.value = '';
  btnSubmit.textContent = 'Guardar';
  btnCancelar.style.display = 'none';
}

async function eliminar(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (res.ok) {
    cargarTabla();
  }
}

cargarTabla();
