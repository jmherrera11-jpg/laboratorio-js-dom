# Registro de Estudiantes — Manipulación de Elementos Web

Aplicación web desarrollada en JavaScript que amplía el registro de estudiantes construido en clase, incorporando manipulación avanzada del DOM, un arreglo global como fuente de datos, visualización de información en formato JSON mediante un modal de Bootstrap, edición y eliminación de registros con confirmación visual, búsqueda y filtrado por carrera, e integración de librerías externas para mejorar la retroalimentación visual del usuario.

## Descripción del proyecto

El sistema permite registrar estudiantes (nombre, carrera y semestre) y gestionarlos completamente desde el navegador, sin backend ni base de datos:

- Registro de estudiantes en un arreglo global (`historialEstudiantes`).
- Visualización dinámica de los registros en una tabla HTML.
- Columna de acciones con botones para **Consultar**, **Editar** y **Eliminar** cada registro.
- Modal de Bootstrap para visualizar el JSON individual de un estudiante o el JSON general de todos los registros, con mensaje adecuado cuando no existen estudiantes.
- Edición de estudiantes con carga automática de datos en el formulario y cambio dinámico del texto del botón principal ("Agregar estudiante" / "Guardar cambios").
- Eliminación de estudiantes con confirmación visual mediante SweetAlert2, evitando borrados accidentales.
- Contador de estudiantes actualizado en tiempo real.
- Botón para limpiar tabla, arreglo, formulario y estado de edición.
- Notificaciones visuales (Toastify) para informar al usuario sobre cada acción realizada (agregar, editar, eliminar, limpiar, validaciones).
- Búsqueda por texto (nombre, carrera o semestre) y botón para limpiar la búsqueda.
- Filtro de estudiantes por carrera mediante un `<select>` cargado dinámicamente con las carreras registradas.

## Tecnologías utilizadas

- **HTML5** — estructura del formulario, la tabla y el modal.
- **JavaScript (Vanilla)** — manipulación del DOM, eventos, arreglos de objetos y lógica de la aplicación.
- **Bootstrap 5.3.3** — estilos, formulario, tabla y componente modal.
- **SweetAlert2** — confirmaciones antes de eliminar un registro.
- **Toastify JS** — notificaciones visuales emergentes.

## Estructura del proyecto
```
├── docs
│   └── Lab_Herrera_4to_ManipulacionElementosWeb.pdf
├── README.md
├── app.js
└── index.html
```
## Cómo ejecutar la aplicación

No requiere instalación ni servidor, ya que es una aplicación 100% del lado del cliente:

1. Clonar o descargar este repositorio.
```bash
   git clone <URL-del-repositorio>
```
2. Abrir el archivo `index.html` directamente en el navegador (doble clic, o "Abrir con" → navegador de preferencia).
3. Ingresar el nombre, carrera y semestre del estudiante y usar los botones disponibles para agregar, editar, eliminar, buscar, filtrar o consultar la información en formato JSON.

> No se requieren dependencias adicionales: Bootstrap, SweetAlert2 y Toastify se cargan mediante CDN directamente en `index.html`.

## Autor

Jhon Marcos Herrera Figueroa — Ingeniería en Tecnologías de la Información y Comunicación