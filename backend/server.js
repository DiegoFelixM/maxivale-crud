require('dotenv').config();

const express = require('express');
const cors = require('cors');

const proveedoresRoutes = require('./routes/proveedores.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.use('/api/proveedores', proveedoresRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});