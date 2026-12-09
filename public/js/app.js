import { fetchTareas, crearTareaAPI } from './api.js';
import { renderizarTareas, mostrarError, setCargando } from './ui.js';

const form = document.getElementById('form-tarea');
const inputTitulo = document.getElementById('input-titulo');

async function cargar() {
    try {
        mostrarError('');
        const tareas = await fetchTareas();
        renderizarTareas(tareas);
    } catch (err) {
        mostrarError(err.message);
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = inputTitulo.value.trim();
    
    try {
        setCargando(true);
        mostrarError('');
        await crearTareaAPI(titulo);
        inputTitulo.value = '';
        await cargar();
    } catch (err) {
        mostrarError(err.message);
    } finally {
        setCargando(false);
    }
});

// Carga inicial al arrancar
cargar();