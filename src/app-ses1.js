const express = require('express');
const tareasRoutes = require('./routes/tareasRoutes');

const app = express();
app.use(express.json());

// Montar las rutas
app.use('/api/tareas', tareasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});