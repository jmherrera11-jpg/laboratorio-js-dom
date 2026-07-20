const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnJSON = document.getElementById("btnJSON");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");
const btnFiltrar=document.getElementById("btnFiltrar");

btnAgregar.addEventListener("click", agregarEstudiante);
btnLimpiar.addEventListener("click", limpiarTabla);
btnJSON.addEventListener("click", mostrarJSONGeneral);
btnBuscar.addEventListener("click", buscarEstudiante);
btnLimpiarBusqueda.addEventListener("click", limpiarBusqueda);
btnFiltrar.addEventListener("click",filtrarCarrera);

let historialEstudiantes = [];
let modoEdicion = false;
let indiceEdicion = -1;
let contadorEstudiantes = 0;

function agregarEstudiante() {
    const estudiante = obtenerDatosFormulario();

    if (!validarEstudiante(estudiante)) {
        mostrarMensaje("Debe completar todos los campos.", "warning");
        return;
    }

    if (modoEdicion) {
        historialEstudiantes[indiceEdicion] = estudiante;
        modoEdicion = false;
        indiceEdicion = -1;
        btnAgregar.textContent = "Agregar estudiante";
        mostrarMensaje("Estudiante actualizado correctamente.", "warning");
    } else {
        ActualizarHistorial(estudiante);
        cargarCarreras();
        mostrarMensaje("Estudiante agregado correctamente.", "success");
    }

    agregarRegistroTabla();
    actualizarTotal();
    limpiarFormulario();

    console.table(historialEstudiantes);
}

function obtenerDatosFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const carrera = document.getElementById("carrera").value;
    const semestre = document.getElementById("semestre").value;

    const estudiante = {
        nombre: nombre,
        carrera: carrera,
        semestre: semestre
    };

    return estudiante;
}

function validarEstudiante(estudiante) {
    if (estudiante.nombre === "" || estudiante.carrera === "" || estudiante.semestre === "") {
        return false;
    }

    return true;
}

function ActualizarHistorial(estudiante) {
    historialEstudiantes.push(estudiante);
}

function agregarRegistroTabla(lista = historialEstudiantes) {
    const tabla = document.getElementById("Registros");
    const cuerpoTabla = document.getElementById("cuerpoTabla");

    tabla.classList.remove("d-none");

    cuerpoTabla.innerHTML = "";

    for (let i = 0; i < lista.length; i++) {

        const fila = document.createElement("tr");
        const indiceReal = historialEstudiantes.indexOf(lista[i]);

        const colNumero = document.createElement("td");
        const colNombre = document.createElement("td");
        const colCarrera = document.createElement("td");
        const colSemestre = document.createElement("td");
        const colAccciones = document.createElement("td");

        const btnConsultar = document.createElement("button")
        btnConsultar.textContent = "Consultar";
        btnConsultar.className = "btn btn-info btn-sm me-2";
        btnConsultar.addEventListener("click",
            function () { abrirModalJSON(historialEstudiantes[indiceReal]); });

        const btnEditar = document.createElement("button")
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn btn-warning btn-sm me-2";
        btnEditar.addEventListener("click", function () {
            EditarEstudiante(indiceReal);
        });

        const btnEliminar = document.createElement("button")
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn btn-danger btn-sm me-2";
        btnEliminar.addEventListener("click", function () {
            EliminarEstudiante(indiceReal);
        });
        cargarCarreras();

        colNumero.textContent = i + 1;
        colNombre.textContent = lista[i].nombre;
        colCarrera.textContent = lista[i].carrera;
        colSemestre.textContent = lista[i].semestre;
        colAccciones.appendChild(btnConsultar);
        colAccciones.appendChild(btnEditar);
        colAccciones.appendChild(btnEliminar);

        fila.appendChild(colNumero);
        fila.appendChild(colNombre);
        fila.appendChild(colCarrera);
        fila.appendChild(colSemestre);
        fila.appendChild(colAccciones);

        cuerpoTabla.appendChild(fila);
    }
}

function actualizarTotal() {
    contadorEstudiantes = historialEstudiantes.length;
    document.getElementById("totalEstudiantes").textContent
        = contadorEstudiantes;
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("semestre").value = "";
}

function limpiarTabla() {
    historialEstudiantes = [];
    document.getElementById("cuerpoTabla").innerHTML = "";
    actualizarTotal();
    limpiarFormulario();
    modoEdicion = false;
    indiceEdicion = -1;
    btnAgregar.textContent = "Agregar estudiante";
    btnAgregar.classList.remove("btn-warning");
    btnAgregar.classList.add("btn-primary");
    actualizarTotal();
    mostrarMensaje("Tabla limpiada correctamente", "secondary");
}

function mostrarMensaje(texto, tipo) {
    let color = "#0d6efd";

    switch (tipo) {
        case "success":
            color = "#198754";
            break;
        case "warning":
            color = "#ffc107";
            break;
        case "danger":
            color = "#dc3545";
            break;
        case "secondary":
            color = "#6c757d";
            break;
    }
    Toastify({
        text: texto,
        duration: 3000,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        style: {
            background: color
        }
    }).showToast();
}

function AbrirModalJSON(estudiante) {
    console.log(estudiante);
}

function abrirModalJSON(datos) {
    const json = JSON.stringify(datos, null, 4);
    document.getElementById("contenidoJSON").textContent = json;
    const modal = new bootstrap.Modal(document.getElementById("modalJSON"));
    modal.show();
}

function mostrarJSONGeneral() {
    if (historialEstudiantes.length === 0) {
        document.getElementById("contenidoJSON").textContent =
            "No existen estudiantes registrados";
        const modal = new bootstrap.Modal(
            document.getElementById("modalJSON")
        );
        modal.show();
        return;
    }
    abrirModalJSON(historialEstudiantes);
}

function EditarEstudiante(indice) {
    document.getElementById("nombre").value =
        historialEstudiantes[indice].nombre;

    document.getElementById("carrera").value =
        historialEstudiantes[indice].carrera;

    document.getElementById("semestre").value =
        historialEstudiantes[indice].semestre;

    modoEdicion = true;
    indiceEdicion = indice;
    btnAgregar.textContent = "Guardar cambios";
}

function EliminarEstudiante(indice) {
    Swal.fire({
        title: "¿Eliminar estudiante?",
        text: "Esta acción no se puede deshacer.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            historialEstudiantes.splice(indice, 1);
            cargarCarreras();
            agregarRegistroTabla();
            actualizarTotal();
            mostrarMensaje("El estudiante se elimino","danger");
            Swal.fire({
                title: "¡Eliminado!",
                text: "El estudiante fue eliminado correctamente.",
                icon: "success"
            });
        }
    });
    
}

function buscarEstudiante(){
    const texto = document
        .getElementById("txtBuscar")
        .value
        .trim()
        .toLowerCase();
    const resultados = historialEstudiantes.filter(function(estudiante){
        return estudiante.nombre.toLowerCase().includes(texto) ||
               estudiante.carrera.toLowerCase().includes(texto) ||
               estudiante.semestre.toString().includes(texto);
    });
    agregarRegistroTabla(resultados);
}

function limpiarBusqueda(){
    document.getElementById("txtBuscar").value="";
    agregarRegistroTabla();
}

function cargarCarreras(){
    const combo=document.getElementById("cmbCarrera");

    combo.innerHTML="<option>Todas</option>";
    const carreras=[];
    historialEstudiantes.forEach(function(estudiante){
        if(!carreras.includes(estudiante.carrera)){
            carreras.push(estudiante.carrera);
        }
    });

    carreras.forEach(function(carrera){
        const opcion=document.createElement("option");
        opcion.value=carrera;
        opcion.textContent=carrera;
        combo.appendChild(opcion);
    });
}

function filtrarCarrera(){
    const carrera = document.getElementById("cmbCarrera").value;

    if(carrera === "Todas"){
        agregarRegistroTabla();
        return;
    }

    const resultados = historialEstudiantes.filter(function(estudiante){
        return estudiante.carrera === carrera;
    });
    agregarRegistroTabla(resultados);
}