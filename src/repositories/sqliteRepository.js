const db = require('../config/db');

class SqliteRepository {
    // Obtiene todas las tareas ordenadas por fecha
    obtenerTodas() {
        const stmt = db.prepare('SELECT * FROM tareas ORDER BY fecha_creacion DESC');
        return stmt.all();
    }

    // Inserta una nueva tarea en la BD
    guardar(titulo) {
        const stmt = db.prepare('INSERT INTO tareas (titulo) VALUES (?)');
        const info = stmt.run(titulo);
        return { id: info.lastInsertRowid, titulo, completada: 0 };
    }
}

module.exports = new SqliteRepository();