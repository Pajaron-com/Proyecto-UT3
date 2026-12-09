const tareasRepository = require('../repositories/tareasRepository');

class TareasService {
    listarTareas() {
        // Regla de negocio o transformación si fuese necesaria
        return tareasRepository.obtenerTodas();
    }

    crearTarea(titulo) {
        // Reglas de negocio (Validaciones del Dominio)
        if (!titulo || typeof titulo !== 'string') {
            throw new Error("El título es obligatorio y debe ser texto.");
        }
        if (titulo.trim().length < 3) {
            throw new Error("El título debe tener al menos 3 caracteres.");
        }

        // Llama a la capa de datos
        return tareasRepository.guardar(titulo.trim());
    }
}

module.exports = new TareasService();