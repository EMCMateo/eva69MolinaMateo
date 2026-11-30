const express = require('express');
const router = express.Router();
const controller = require('../controllers/vehiculo.controller');

router.get('/', controller.getVehiculos);
router.post('/', controller.postVehiculo);

module.exports = router;