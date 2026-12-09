const tareasService = require('../services/tareasService');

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
            // Separa errores de validación (400) de errores de servidor (500)
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new TareasController();