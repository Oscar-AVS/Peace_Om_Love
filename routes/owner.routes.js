// ========================================================
// Rutas: Dueño
// Proyecto: Peace Om Love Store
// Descripción: Define las rutas disponibles para el dueño.
// ========================================================
const express = require('express');

const ownerController = require('../controllers/owner.controller');
const internalUserController = require('../controllers/internal-user.controller');

const router = express.Router();

router.get('/dashboard', ownerController.getDashboard);

router.get('/users', internalUserController.getInternalUsers);
router.post('/users/:userId/role', internalUserController.updateUserRole);

module.exports = router;