const TareasService = require('../services/tareasService');

// Selección de persistencia mediante Inversión de Dependencias:
// Se puede cambiar de sqliteRepository a jsonRepository cambiando solo esta línea
const sqliteRepository = require('../repositories/sqliteRepository');
const jsonRepository = require('../repositories/jsonRepository');

// Inyectamos el repositorio deseado en el servicio
const usarBD = true; // O mediante variable de entorno: process.env.USE_DB === 'true'
const repositoryElegido = usarBD ? sqliteRepository : jsonRepository;

const tareasService = new TareasService(repositoryElegido);

class TareasController {
    getTareas(req, res) {
        try {
            const tareas = tareasService.listarTareas();
            res.json(tareas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    postTarea(req, res) {
        try {
            const { titulo } = req.body;
            const nuevaTarea = tareasService.crearTarea(titulo);
            res.status(201).json(nuevaTarea);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new TareasController();