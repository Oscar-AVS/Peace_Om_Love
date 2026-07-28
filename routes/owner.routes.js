// Owner Routes 
const express = require('express');
const router = express.Router();

const ownerController = require('../controllers/owner.controller');

router.get('/dashboard', ownerController.getDashboard);

module.exports = router;
