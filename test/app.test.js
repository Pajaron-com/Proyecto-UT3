const assert = require('node:assert');
const test = require('node:test');
const fs = require('fs');
const path = require('path');

test('Verificación de la estructura modular del proyecto (UT3)', async (t) => {
    
    await t.test('Debe existir el esquema de base de datos SQL', () => {
        const schemaPath = path.join(__dirname, '../schema.sql');
        assert.strictEqual(fs.existsSync(schemaPath), true, 'Falta el archivo schema.sql');
    });

    await t.test('Debe existir la capa de repositorios', () => {
        const sqliteRepoPath = path.join(__dirname, '../src/repositories/sqliteRepository.js');
        assert.strictEqual(fs.existsSync(sqliteRepoPath), true, 'Falta sqliteRepository.js');
    });

    await t.test('Debe existir el frontend modular con ES Modules', () => {
        const apiJsPath = path.join(__dirname, '../public/js/api.js');
        const uiJsPath = path.join(__dirname, '../public/js/ui.js');
        assert.strictEqual(fs.existsSync(apiJsPath), true, 'Falta public/js/api.js');
        assert.strictEqual(fs.existsSync(uiJsPath), true, 'Falta public/js/ui.js');
    });
});

test('Verificación de lógica de negocio (SRP en Service)', () => {
    const TareasService = require('../src/services/tareasService');
    
    // Mock de repositorio para probar la Inversión de Dependencias (DIP)
    const mockRepo = {
        obtenerTodas: () => [],
        guardar: (t) => ({ id: 1, titulo: t })
    };

    const service = new TareasService(mockRepo);

    // Test de validación de título corto
    assert.throws(
        () => service.crearTarea('ab'),
        { message: 'El título debe tener al menos 3 caracteres.' },
        'El servicio debe rechazar títulos de menos de 3 caracteres'
    );

    // Test de creación correcta
    const nueva = service.crearTarea('Estudiar SOLID');
    assert.strictEqual(nueva.titulo, 'Estudiar SOLID');
});