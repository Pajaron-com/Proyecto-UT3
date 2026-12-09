class TareasService {
    // INYECCIÓN DE DEPENDENCIAS: Recibe el repositorio por constructor
    constructor(repository) {
        if (!repository) {
            throw new Error("Se requiere una instancia de repositorio.");
        }
        this.repository = repository;
    }

    listarTareas() {
        return this.repository.obtenerTodas();
    }

    crearTarea(titulo) {
        if (!titulo || typeof titulo !== 'string') {
            throw new Error("El título es obligatorio y debe ser texto.");
        }
        if (titulo.trim().length < 3) {
            throw new Error("El título debe tener al menos 3 caracteres.");
        }

        return this.repository.guardar(titulo.trim());
    }
}

module.exports = TareasService; // Exportamos la clase, no la instancia