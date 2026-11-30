const express = require('express');
const cors = require('cors');
const vehiculoRoutes = require('./routes/vehiculo.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/vehiculos', vehiculoRoutes);

app.listen(3000, () => {
  console.log('Puerto 3000');
});