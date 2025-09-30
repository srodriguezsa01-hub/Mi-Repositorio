# 📄 README – Sistema de Reservas de Citas Médicas

Este proyecto es una aplicación web sencilla para la **gestión de citas médicas** en una clínica.  
Está desarrollado con **HTML, CSS y JavaScript**, usando `localStorage` para almacenar los datos de forma local en el navegador.

---

## ⚙️ Funcionamiento

### 1. **Inicio (index.html)**
- Muestra la página principal de la clínica con un **carrusel de imágenes**, secciones de especialidades y botones de navegación.
- Al hacer clic en una especialidad, se redirige a `reserva.html` con el campo de **especialidad preseleccionado** y los **doctores asociados** listos para elegir.

### 2. **Reserva de Citas (reserva.html + formulario.js)**
- Contiene un **formulario dinámico** con los siguientes campos:
  - Nombre del paciente  
  - Fecha y hora de la cita  
  - Especialidad (cargada dinámicamente o preseleccionada desde el inicio)  
  - Doctor (según la especialidad)  
- Validación: no se puede reservar sin completar todos los datos.  
- Al confirmar, la cita se guarda en `localStorage`.

### 3. **Listado de Citas**
- Las citas se muestran en una **tabla** (desktop) o en **cards** (móviles).  
- Cada cita tiene un **estado**:
  - `Pendiente` (cuando se crea)  
  - `Cancelada` (cuando se cancela desde la tabla/listado)  

> ⚠️ Importante: Las citas **no se eliminan del localStorage**, solo cambian su estado a "Cancelada".


### 4. **Persistencia**
- Toda la información se guarda en `localStorage`.  
- Aunque cierres y vuelvas a abrir el navegador, las citas seguirán disponibles.  


## 📂 Estructura del proyecto

```
/proyecto-clinica
│
├── index.html         # Página principal con carrusel y secciones
├── reserva.html       # Formulario de reservas de citas
├── especialidades.html  
├── citas.html  
├── css/
│   └── style.css      # Estilos principales
├── js/
│   └── formulario.js  # Lógica de formulario y gestión de citas
    └── citas.js  
└── readme.txt         # Documento de presentación
```

---

## 🚀 Tecnologías utilizadas
- **HTML5** → Estructura del sitio  
- **CSS3 + Variables** → Diseño responsive y moderno  
- **Bootstrap** → Componentes y grid  
- **JavaScript (Vanilla)** → Manejo de formulario, citas y localStorage  
