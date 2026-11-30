const vehiculoRepo = require('../repositories/vehiculo.repository');

function calcularImpuesto(valorComercial, fabricacion, marca) {
  const base = valorComercial * 0.025;
  let impuesto = base;

  if (fabricacion < 2010) {
    impuesto += base * 0.10;
  }

  const primeraLetra = marca.trim()[0].toLowerCase();
  if (['a', 'e', 'i', 'o', 'u'].includes(primeraLetra)) {
    impuesto -= 30;
  }

  if (impuesto < 0) {
    impuesto = 0;
  }

  return Number(impuesto.toFixed(2));
}

function generarCodigo(placa, propietario, fabricacion) {
  const tresLetras = placa.substring(0, 3);
  const largoNombre = propietario.trim().length;
  const ultimoDigito = String(fabricacion).slice(-1);
  return `${tresLetras}${largoNombre}${ultimoDigito}`;
}

async function listarVehiculos() {
  return await vehiculoRepo.obtenerTodos();
}

async function registrarVehiculo(datos) {
  const { placa, propietario, marca, fabricacion, valor_comercial } = datos;

  if (!placa || !propietario || !marca || fabricacion == null || valor_comercial == null) {
    throw { status: 400, message: 'Faltan datos obligatorios' };
  }

  const placaLimpia = placa.trim().toUpperCase();
  const propietarioLimpio = propietario.trim();
  const marcaLimpia = marca.trim();
  const anio = Number(fabricacion);
  const valor = Number(valor_comercial);

  if (placaLimpia[3] !== '-') {
    throw { status: 400, message: 'La placa debe tener un guion en la cuarta posición' };
  }
  if (placaLimpia[4] || placaLimpia[5] || placaLimpia[6] == '') {
    throw { status: 400, message: 'La placa no tiene nignun numero' };
  }

  if (isNaN(valor) || valor <= 0) {
    throw { status: 400, message: 'El valor comercial no puede ser negativo' };
  }

  if (!Number.isInteger(anio)) {
    throw { status: 400, message: 'El año de fabricación debe ser entero' };
  }

  const existe = await vehiculoRepo.buscarPorPlaca(placaLimpia);
  if (existe) {
    throw { status: 409, message: 'La placa ya está registrada' };
  }

  const impuesto = calcularImpuesto(valor, anio, marcaLimpia);
  const codigo_revision = generarCodigo(placaLimpia, propietarioLimpio, anio);

  const nuevo = {
    placa: placaLimpia,
    propietario: propietarioLimpio,
    marca: marcaLimpia,
    fabricacion: anio,
    valor_comercial: valor,
    impuesto,
    codigo_revision
  };

  return await vehiculoRepo.guardar(nuevo);
}

module.exports = { listarVehiculos, registrarVehiculo };