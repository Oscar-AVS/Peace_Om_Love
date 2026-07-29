// ========================================================
// Rutas: Dueño
// Proyecto: Peace Om Love Store
// Descripción: Define las rutas disponibles para el dueño.
// ========================================================

const express = require('express');

const ownerController = require('../controllers/owner.controller');

const router = express.Router();

router.get('/dashboard', ownerController.getDashboard);

module.exports = router;