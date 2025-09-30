// ============================ 
// MANEJO DE CITAS
// ============================

// Elementos
const tablaCitas = document.getElementById("tablaCitas");
const tbody = tablaCitas.querySelector("tbody");
const sinCitasDiv = document.getElementById("sinCitas");
const filtroEspecialidad = document.getElementById("filtroEspecialidad");
const filtroEstado = document.getElementById("filtroEstado");
const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");

// ============================
// Cargar citas desde localStorage
// ============================
function obtenerCitas() {
  return JSON.parse(localStorage.getItem("citas")) || [];
}

// Guardar citas
function guardarCitas(citas) {
  localStorage.setItem("citas", JSON.stringify(citas));
}

// ============================
// Mostrar citas en tabla
// ============================
function mostrarCitas() {
  const citas = obtenerCitas();
  tbody.innerHTML = "";

  if (citas.length === 0) {
    tablaCitas.classList.add("d-none");
    sinCitasDiv.classList.remove("d-none");
    return;
  }

  citas.forEach((cita, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${cita.fecha}</td>
      <td>${cita.hora}</td>
      <td>${cita.especialidad}</td>
      <td>${cita.doctor}</td>
      <td>
        <span class="badge 
          ${cita.estado === "Confirmada" ? "bg-success" : "bg-danger"}">
          ${cita.estado}
        </span>
      </td>
      <td>
        ${
          cita.estado === "Confirmada"
            ? `<button class="btn btn-sm btn-outline-danger" onclick="cancelarCita(${index})">Cancelar</button>`
            : `<button class="btn btn-sm btn-outline-success" onclick="reactivarCita(${index})">Reactivar</button>`
        }
      </td>
    `;

    tbody.appendChild(fila);
  });

  tablaCitas.classList.remove("d-none");
  sinCitasDiv.classList.add("d-none");
}

// ============================
// Cancelar cita
// ============================
function cancelarCita(index) {
  let citas = obtenerCitas();
  citas[index].estado = "Cancelada";
  guardarCitas(citas);
  mostrarCitas();
}

// ============================
// Reactivar cita
// ============================
function reactivarCita(index) {
  let citas = obtenerCitas();
  citas[index].estado = "Confirmada";
  guardarCitas(citas);
  mostrarCitas();

  // Mostrar alerta de éxito
  alert("La cita ha sido reactivada correctamente ✅");
}

// ============================
// Filtrar citas
// ============================
function filtrarCitas() {
  const especialidad = filtroEspecialidad.value;
  const estado = filtroEstado.value;
  const citas = obtenerCitas();

  const filtradas = citas.filter(cita => {
    return (especialidad === "" || cita.especialidad === especialidad) &&
           (estado === "" || cita.estado === estado);
  });

  tbody.innerHTML = "";

  if (filtradas.length === 0) {
    tablaCitas.classList.add("d-none");
    sinCitasDiv.classList.remove("d-none");
    return;
  }

  filtradas.forEach((cita, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${cita.fecha}</td>
      <td>${cita.hora}</td>
      <td>${cita.especialidad}</td>
      <td>${cita.doctor}</td>
      <td>
        <span class="badge 
          ${cita.estado === "Confirmada" ? "bg-success" : "bg-danger"}">
          ${cita.estado}
        </span>
      </td>
      <td>
        ${
          cita.estado === "Confirmada"
            ? `<button class="btn btn-sm btn-outline-danger" onclick="cancelarCita(${index})">Cancelar</button>`
            : `<button class="btn btn-sm btn-outline-success" onclick="reactivarCita(${index})">Reactivar</button>`
        }
      </td>
    `;

    tbody.appendChild(fila);
  });

  tablaCitas.classList.remove("d-none");
  sinCitasDiv.classList.add("d-none");
}

// ============================
// Limpiar filtros
// ============================
btnLimpiarFiltros.addEventListener("click", () => {
  filtroEspecialidad.value = "";
  filtroEstado.value = "";
  mostrarCitas();
});

// ============================
// Eventos
// ============================
filtroEspecialidad.addEventListener("change", filtrarCitas);
filtroEstado.addEventListener("change", filtrarCitas);

// ============================
// Inicialización
// ============================
mostrarCitas();
