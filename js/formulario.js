// formulario.js

// Lista de doctores por especialidad
const doctoresPorEspecialidad = {
    "Cardiología": ["Dr. Luis García", "Dra. María Torres"],
    "Pediatría": ["Dr. Juan Pérez", "Dra. Sofía Mendoza"],
    "Traumatología": ["Dr. Carlos Fernández", "Dra. Ana Rojas"],
    "Ginecología": ["Dra. Carmen Silva", "Dr. Julio Morales"],
    "Oftalmología": ["Dr. Pedro Castillo", "Dra. Laura Gutiérrez"],
    "Dermatología": ["Dr. Ricardo López", "Dra. Elena Ramírez"]
};

// Referencias al DOM
const form = document.getElementById("formReserva");
const especialidadSelect = document.getElementById("especialidad");
const doctorSelect = document.getElementById("doctor");

// Función para cargar doctores según la especialidad
function cargarDoctores(especialidad) {
    doctorSelect.innerHTML = `<option value="">Seleccione un doctor</option>`;
    if (especialidad && doctoresPorEspecialidad[especialidad]) {
        doctoresPorEspecialidad[especialidad].forEach(doc => {
            const option = document.createElement("option");
            option.value = doc;
            option.textContent = doc;
            doctorSelect.appendChild(option);
        });
    }
}

// Detectar cambios en la especialidad
especialidadSelect.addEventListener("change", e => {
    cargarDoctores(e.target.value);
});

// --- 🔹 NUEVO: Leer especialidad desde query string ---
const params = new URLSearchParams(window.location.search);
const especialidadURL = params.get("especialidad");

if (especialidadURL) {
    especialidadSelect.value = especialidadURL;
    cargarDoctores(especialidadURL);
}

// --- Manejo de formulario ---
form.addEventListener("submit", e => {
    e.preventDefault();

    if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add("was-validated");
        return;
    }

    const cita = {
        id: Date.now(),
        nombre: document.getElementById("nombre").value,
        dni: document.getElementById("dni").value,
        email: document.getElementById("email").value,
        telefono: document.getElementById("telefono").value,
        especialidad: especialidadSelect.value,
        doctor: doctorSelect.value,
        fecha: document.getElementById("fecha").value,
        hora: document.getElementById("hora").value,
        motivo: document.getElementById("motivo").value,
        estado: "Activa"
    };

    // Guardar en localStorage
    const citas = JSON.parse(localStorage.getItem("citas")) || [];
    citas.push(cita);
    localStorage.setItem("citas", JSON.stringify(citas));

    // Mostrar confirmación
    document.getElementById("formReserva").style.display = "none";
    const confirmacion = document.getElementById("confirmacion");
    confirmacion.style.display = "block";

    document.getElementById("conf-nombre").textContent = cita.nombre;
    document.getElementById("conf-dni").textContent = cita.dni;
    document.getElementById("conf-especialidad").textContent = cita.especialidad;
    document.getElementById("conf-doctor").textContent = cita.doctor;
    document.getElementById("conf-fecha").textContent = cita.fecha;
    document.getElementById("conf-hora").textContent = cita.hora;
    document.getElementById("conf-email").textContent = cita.email;
});
