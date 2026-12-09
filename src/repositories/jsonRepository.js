const fs = require('fs');
const path = require('path');

class JsonRepository {
    constructor() {
        this.filePath = path.join(__dirname, '../../db.json');
        this._initFile();
    }

    _initFile() {
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([]));
        }
    }

    _read() {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(data || '[]');
    }

    _write(data) {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }

    // Cumple el mismo "contrato" que SqliteRepository
    obtenerTodas() {
        return this._read();
    }

    guardar(titulo) {
        const tareas = this._read();
        const nuevaTarea = {
            id: Date.now(),
            titulo,
            completada: 0,
            fecha_creacion: new Date().toISOString()
        };
        tareas.unshift(nuevaTarea);
        this._write(tareas);
        return nuevaTarea;
    }
}

module.exports = new JsonRepository();