const express = require('express');
const path = require('path');
const tareasRoutes = require('./routes/tareasRoutes');

const app = express();
app.use(express.json());

// Servir la carpeta frontend estática
app.use(express.static(path.join(__dirname, '../public')));

// Rutas de la API
app.use('/api/tareas', tareasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});