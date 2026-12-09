// Capa de Interfaz Cliente: Manipulación directa del DOM
const listaTareas = document.getElementById('lista-tareas');
const mensajeError = document.getElementById('mensaje-error');
const btnGuardar = document.getElementById('btn-guardar');

export function renderizarTareas(tareas) {
    listaTareas.innerHTML = '';
    if (tareas.length === 0) {
        listaTareas.innerHTML = '<li class="list-empty">No hay tareas pendientes.</li>';
        return;
    }
    tareas.forEach(t => {
        const li = document.createElement('li');
        li.textContent = `${t.titulo} — (${new Date(t.fecha_creacion).toLocaleTimeString()})`;
        listaTareas.appendChild(li);
    });
}

export function mostrarError(msg) {
    mensajeError.textContent = msg;
    mensajeError.style.display = msg ? 'block' : 'none';
}

export function setCargando(cargando) {
    btnGuardar.disabled = cargando;
    btnGuardar.textContent = cargando ? 'Guardando...' : 'Añadir Tarea';
}