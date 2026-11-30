const vehiculoService = require('../services/vehiculo.service');

async function getVehiculos(req, res) {
  try {
    const lista = await vehiculoService.listarVehiculos();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: 'Error al consultar vehículos' });
  }
}

async function postVehiculo(req, res) {
  try {
    const creado = await vehiculoService.registrarVehiculo(req.body);
    res.status(201).json(creado);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || 'Error al registrar' });
  }
}

module.exports = { getVehiculos, postVehiculo };