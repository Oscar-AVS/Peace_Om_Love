// ================== APP PRINCIPAL ==================
// Proyecto: Peace Om Love Store
// Objetivo: Configurar servidor con Express y MVC
// Autores: NEVEN; María Fernanda Padmé Lakshmi Martinez Jara - Oscar Alexander Vilchis Soto (2026)
// ===================================================

const express = require('express');
const path = require('path');

const app = express();

// Importar rutas
const ownerRoutes = require('./routes/owner.routes');

// Configurar EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Permitir recibir datos de formularios
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Carpeta pública para CSS, JS e imágenes
app.use(express.static(path.join(__dirname, 'public')));

// Rutas principales
app.use('/owner', ownerRoutes);

// Puerto del servidor
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});