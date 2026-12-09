// Capa de Infraestructura Cliente: Comunicación HTTP aislada
const API_URL = '/api/tareas';

export async function fetchTareas() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener las tareas");
    return await res.json();
}

export async function crearTareaAPI(titulo) {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al crear la tarea");
    return data;
}